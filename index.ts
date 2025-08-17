import { KiteConnect } from "kiteconnect";
import dotenv from "dotenv";

dotenv.config();


const apiKey = "p385f9czloj0zjlk";
const apiSecret ="t0fi9b0e51m8kbmudpr7zt18ob5cjra4";
const requestToken ="otsCVUynaIEKfun1DxDUmHiLR9nbnZyP";


const kc = new KiteConnect({ api_key: apiKey as string });

console.log(kc.getLoginURL()); // can get loging token useing and logging

async function init() {
  try {
    await generateSession();
    await getProfile();
    await Trade();
  } catch (err) {
    console.error(err);
  }
}

async function generateSession() {
  try {
    const response = await kc.generateSession(requestToken, apiSecret);
    kc.setAccessToken(response.access_token); /// once acess token we get remove the function
    console.log("Session generated:", response);
  } catch (err) {
    console.error("Error generating session:", err);
  }
}

async function getProfile() {
  try {
    const profile = await kc.getProfile();
    console.log("Profile:", profile);
  } catch (err) {
    console.error("Error getting profile:", err);
  }
}

async function Trade() {
    try {
      const placedOrdder = await kc.placeOrder('regular',{ exchange:'NSE',
        tradingsymbol:'HDFCBANK',
        transaction_type:'BUY',
        quantity:1,
        product:'CNC',
        order_type:'MARKET'
      });
      console.log("placeOrder:", placedOrdder);
    } catch (err) {
      console.error("Error getting trading:", err);
    }
  }
// Initialize the API calls
init();