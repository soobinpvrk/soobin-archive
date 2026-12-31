import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 자기소개는 수빈이네(subine)로 옮겼다. 예전 주소로 들어오면 넘긴다. */
  async redirects() {
    return [
      /* 수빈이네의 주소를 바꿨다. */
      {
        source: "/works/subine",
        destination: "/works/soobinne",
        permanent: false,
      },
      {
        source: "/introduction/:week(\\d)",
        destination: "https://soobinne.vercel.app/introduction/:week",
        permanent: false,
      },
      {
        source: "/introduction",
        destination: "https://soobinne.vercel.app/#introduction",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
