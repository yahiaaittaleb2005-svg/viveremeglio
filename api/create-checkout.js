import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req,res){
 const session = await stripe.checkout.sessions.create({
  payment_method_types:["card"],
  mode:"payment",
  line_items:[{
    price_data:{
      currency:"eur",
      product_data:{name:"Planner Vivere Meglio"},
      unit_amount:900
    },
    quantity:1
  }],
  success_url:`${req.headers.origin}/success.html`,
  cancel_url:`${req.headers.origin}/cancel.html`
 });
 res.json({url:session.url});
}
