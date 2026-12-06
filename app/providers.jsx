"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/redux/store";

export default function Providers({ children }) {
  const [store] = useState(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
