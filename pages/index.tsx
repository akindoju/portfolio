import { Homepage } from "@/components/Homepage/Homepage";
import Head from "next/head";

export default function home() {
  return (
    <>
      <Head>
        <title>Olusola Akindoju | Senior Software Engineer</title>
        <meta
          name="description"
          content="Senior software engineer with 5+ years building production web and mobile products end to end. React, TypeScript, Next.js, Node.js and PostgreSQL on AWS, and AI agent systems that run engineering workflows unattended."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <Homepage />
    </>
  );
}
