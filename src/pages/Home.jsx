import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import toast from "react-hot-toast";
import { Redirect } from "@shopify/app-bridge/actions";
import { useAppBridge } from "../components/AppBridgeProvider";
import { useNavigate } from "react-router-dom";
import { getSessionToken } from "@shopify/app-bridge-utils";
import axios from "axios"; // ✅ Make sure axios is imported

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const app = useAppBridge();

  const savedShop = useSelector((state) => state.auth.shop);
  const savedToken = useSelector((state) => state.auth.accessToken);

  useEffect(() => {
    async function fetchAuth() {
      try {
        const sessionToken = await getSessionToken(app);
        console.log("SESSION TOKEN:", sessionToken);

        const res = await axios.get("https://ai-seo-backend.pringoapps.com/auth/custom-token", {
          headers: {
            Authorization: `Bearer ${sessionToken}`,
          },
        });

        const data = res.data;
        console.log("Auth Response:", data);

        dispatch(login({ shop: data.shop, accessToken: data.token }));
      } catch (err) {
        console.error("Auth error", err);
        toast.error("Authentication failed");
      }
    }

    fetchAuth();
  }, [app, dispatch]);

  const goTo = (path) => {
    navigate(path);
    const redirect = Redirect.create(app);
    redirect.dispatch(Redirect.Action.APP, path);
  };

  return (
    <div>
      <h1>Home Page</h1>
      <button onClick={() => goTo("/payments")}>Go to Payments</button>
      <button onClick={() => goTo("/bulk")}>Go to Bulk</button>
      <button onClick={() => goTo("/bulk/image")}>Go to Image Bulk</button>
    </div>
  );
};

export default Home;
