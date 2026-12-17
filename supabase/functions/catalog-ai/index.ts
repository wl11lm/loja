// Supabase Edge Function: catalog-ai
// Secrets: GEMINI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
Deno.serve(async req => {
 const headers={"Content-Type":"application/json","Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info, x-supabase-api-version","Access-Control-Allow-Methods":"POST, OPTIONS"};
 const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(req.method==="OPTIONS")return new Response(null,{headers});
 if(req.method!=="POST")return reply({error:"Método não permitido"},405);
 const token=req.headers.get("Authorization");
 if(!token?.startsWith("Bearer "))return reply({error:"Autenticação necessária"},401);
 const publicKey=Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
 if(!publicKey)return reply({error:"Chave pública Supabase não disponível na função"},503);
 const client=createClient(Deno.env.get("SUPABASE_URL")!,publicKey,{global:{headers:{Authorization:token}}});
 const {data:{user},error:authError}=await client.auth.getUser(token.slice(7));
 if(authError||!user)return reply({error:"Sessão inválida"},401);
 // IMPORTANT: Restrict access to known administrator IDs in production.
 const allowed=(Deno.env.get("CATALOG_ADMIN_UIDS")||"").split(",").map(x=>x.trim()).filter(Boolean);
 if(!allowed.length||!allowed.includes(user.id))return reply({error:"Usuário não autorizado para IA"},403);
 const key=Deno.env.get("GEMINI_API_KEY");
 if(!key)return reply({error:"Configure GEMINI_API_KEY"},503);
 let body;
 try{body=await req.json()}catch{return reply({error:"JSON inválido"},400)}
 const images=body?.images;
 if(!["sequence","rank"].includes(body?.mode)||!Array.isArray(images)||!images.length||images.length>6||images.some(x=>x.mimeType!=="image/jpeg"||typeof x.data!=="string"||x.data.length>1_500_000))return reply({error:"Envie até 6 imagens JPEG pequenas"},400);
 const prompt=body.mode==="rank" ? `Avalie estas ${images.length} fotos do MESMO produto para uma loja de usados. PRIORIDADE ABSOLUTA: a primeira foto deve mostrar a FRENTE/CAPA EXTERNA COMPLETA do produto, com título e arte visíveis, de frente e sem cortes. Para livros, capa frontal fechada vence lombada, contracapa, páginas internas, mapas e detalhes, mesmo que estes estejam mais nítidos. Para box, prefira foto frontal do conjunto completo, não um volume isolado. Somente entre fotos de capa/frente compare nitidez, enquadramento e iluminação. Depois ordene as fotos restantes para mostrar ângulos complementares; não elimine fotos. Ordene todas as fotos por adequação ao anúncio, preservando todos os índices de 0 a ${images.length-1}, sem repetir. Responda APENAS JSON {"order":[0,1]}.` : `Você cataloga produtos usados de uma lojinha brasileira. As fotos estão em ordem cronológica. Agrupe fotos consecutivas do MESMO produto, mesmo quando ângulo/capa/lombada mudam. Não misture produtos diferentes. Cada índice de 0 a ${images.length-1} deve aparecer exatamente uma vez. Para cada grupo, devolva índices, name (título curto e factual), category ("Livros" para livros, ou categoria curta). Se não souber identificar, use "Produto a identificar". Responda SOMENTE JSON no formato {"items":[{"indices":[0,1],"name":"...","category":"..."}]}. Não gere descrição. Não inclua preço.`;
 const parts=[{text:prompt},...images.map(x=>({inline_data:{mime_type:"image/jpeg",data:x.data}}))];
 const model=Deno.env.get("GEMINI_MODEL")||"gemini-3.5-flash-lite";
 const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(model)+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:"application/json",temperature:0.1}})});
 const result=await response.json();
 if(!response.ok)return reply({error:"Gemini falhou",detail:result?.error?.message||"Erro remoto"},502);
 try{
  const raw=result.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join("")||"";
  const parsed=JSON.parse(raw);
  if(body.mode==="rank"){
   if(!Array.isArray(parsed.order)||parsed.order.length!==images.length||new Set(parsed.order).size!==images.length||parsed.order.some((n:unknown)=>!Number.isInteger(n)||n<0||n>=images.length))throw Error("Ordem inválida");
   return reply({order:parsed.order});
  }
  if(!Array.isArray(parsed.items))throw Error("Formato inválido");
  return reply({items:parsed.items});
 }catch{return reply({error:"Resposta da IA inválida"},502)}
});
