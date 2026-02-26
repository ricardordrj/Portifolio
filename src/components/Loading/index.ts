import Loading from "./Loading";
import dynamic from "next/dynamic";

const LoadingModal = dynamic(() => import("./LoadingModal"), {
  ssr: false,
});

export { Loading, LoadingModal };
