import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import BaseLayout from "@/templates/baseLayout";
import { LoadingModal } from "@/components/Loading";
import { MarkdownContainer } from "./styles";

import type { NextPage } from "next";

const mdReader: NextPage = () => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/md/UpgradePC.md")
      .then((res) => res.text())
      .then((text) => {
        setTimeout(() => {
          setContent(text);
          setLoading(false);
        }, 2000);
      })
      .catch((err) => {
        console.error("Error loading markdown:", err);
        setLoading(false);
      });
  }, []);

  return (
    <BaseLayout>
      {loading ? (
        <LoadingModal isOpen={loading} />
      ) : (
        <MarkdownContainer>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content || "No content found."}
          </ReactMarkdown>
        </MarkdownContainer>
      )}
    </BaseLayout>
  );
};

export default mdReader;
