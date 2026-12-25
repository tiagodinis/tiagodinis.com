import { useEffect, useRef, useState } from "react";
import MetaHead from "../components/MetaHead";
import styled from "styled-components";

const COMMAND =
  "curl -fsSL https://tiagodinis.com/setup.sh | bash -s -- --yes";

export default function Setup() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef();

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(COMMAND);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = COMMAND;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <MetaHead
        title="Fresh machine setup — Tiago Dinis"
        description="Fresh machine setup"
      />
      <Page>
        <Content>
          <Title>Fresh machine setup</Title>

          <CommandRow>
            <Command>{COMMAND}</Command>
            <CopyButton type="button" onClick={copyCommand}>
              {copied ? "Copied" : "Copy"}
            </CopyButton>
          </CommandRow>

          <RepoLink
            href="https://github.com/tiagodinis/dotfiles"
            target="_blank"
            rel="noreferrer"
          >
            github.com/tiagodinis/dotfiles
          </RepoLink>
        </Content>
      </Page>
    </>
  );
}

const Page = styled.main`
  min-height: 100vh;
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f1f1;
  color: #393939;
  font-family: "Work Sans", sans-serif;
`;

const Content = styled.section`
  width: 100%;
  max-width: 720px;
`;

const Title = styled.h1`
  margin-bottom: 24px;
  font-family: "Raleway", sans-serif;
  font-weight: 400;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.1;
  color: #4a4a4a;
`;

const CommandRow = styled.div`
  display: flex;
  align-items: stretch;
  gap: 10px;
  margin-bottom: 16px;

  @media (max-width: 620px) {
    flex-direction: column;
  }
`;

const Command = styled.code`
  flex: 1;
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 14px 16px;
  border-radius: 6px;
  background: #2d2d2d;
  color: #fafafa;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const CopyButton = styled.button`
  min-width: 88px;
  padding: 14px 18px;
  border: 0;
  border-radius: 6px;
  background: #3b80fe;
  color: #fff;
  font-family: "Work Sans", sans-serif;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;

  &:hover {
    background: #2b6fe8;
  }

  &:focus-visible {
    outline: 3px solid rgba(59, 128, 254, 0.35);
    outline-offset: 2px;
  }
`;

const RepoLink = styled.a`
  font-size: 14px;
  color: #3b80fe;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
