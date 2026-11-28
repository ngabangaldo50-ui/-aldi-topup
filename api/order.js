export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({sukses:false});
  const { product, target } = req.body;
  const ref_id = "ALDI-" + Date.now();
  const response = await fetch("https://ditopup.com/api/v1/order", {
    method: "POST",
    headers: {
      "X-API-Key": process.env.DITOPUP_API_KEY,
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({ ref_id, product, target })
  });
  const data = await response.json();
  return res.json({ 
    sukses: data.success === true, 
    trx_id: data?.data?.trx_id || ref_id, 
    pesan: data?.error?.message || JSON.stringify(data).slice(0,200) 
  });
}
