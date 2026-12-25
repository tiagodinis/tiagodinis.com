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
        title="Fresh setup — Tiago Dinis"
        description="Set up my Omarchy machine from a fresh boot."
      />
      <Page>
        <Card>
          <Eyebrow>tiagodinis.com/setup</Eyebrow>
          <Title>Fresh machine setup</Title>
          <Intro>
            Open a terminal, paste the command below, and enter your sudo
            password once. Everything else is automatic.
          </Intro>

          <CommandRow>
            <Command>{COMMAND}</Command>
            <CopyButton type="button" onClick={copyCommand}>
              {copied ? "Copied!" : "Copy"}
            </CopyButton>
          </CommandRow>

          <Steps>
            <li>Open the terminal on the fresh Omarchy machine.</li>
            <li>Paste the command and press Enter.</li>
            <li>Enter your sudo password once.</li>
            <li>
              Sign in to MegaSync once when it opens (MFA), then sync{" "}
              <code>zettelkasten</code> to <code>~/MEGAsync/zettelkasten</code>.
            </li>
          </Steps>

          <FootNote>
            VS Code is installed and configured by the script. The repo is{" "}
            <a
              href="https://github.com/tiagodinis/dotfiles"
              target="_blank"
              rel="noreferrer"
            >
              tiagodinis/dotfiles
            </a>
            .
          </FootNote>
        </Card>
      </Page>
    </>
  );
}

const Page = styled.main`
  min-height: 100vh;
  padding: 48px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f1f1;
  color: #393939;
  font-family: "Work Sans", sans-serif;
`;

const Card = styled.section`
  width: 100%;
  max-width: 820px;
  padding: clamp(24px, 5vw, 56px);
  border: 1px solid #e3e3e3;
  border-radius: 12px;
  background: #fafafa;
  box-shadow: 0 18px 50px rgba(45, 45, 45, 0.08);
`;

const Eyebrow = styled.p`
  margin-bottom: 14px;
  font-family: "Work Sans", sans-serif;
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8b8b8b;
`;

const Title = styled.h1`
  margin-bottom: 16px;
  font-family: "Raleway", sans-serif;
  font-weight: 700;
  font-size: clamp(32px, 5vw, 48px);
  line-height: 1.1;
  color: #4a4a4a;
`;

const Intro = styled.p`
  max-width: 620px;
  margin-bottom: 28px;
  font-size: 18px;
  line-height: 1.55;
  color: #555;
`;

const CommandRow = styled.div`
  display: flex;
  align-items: stretch;
  gap: 10px;
  margin-bottom: 28px;

  @media (max-width: 620px) {
    flex-direction: column;
  }
`;

const Command = styled.code`
  flex: 1;
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 16px 18px;
  border-radius: 8px;
  background: #242424;
  color: #fafafa;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const CopyButton = styled.button`
  min-width: 92px;
  padding: 14px 18px;
  border: 0;
  border-radius: 8px;
  background: #3b80fe;
  color: #fff;
  font-family: "Work Sans", sans-serif;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #2b6fe8;
  }

  &:focus-visible {
    outline: 3px solid rgba(59, 128, 254, 0.35);
    outline-offset: 2px;
  }
`;

const Steps = styled.ol`
  display: grid;
  gap: 10px;
  margin-bottom: 28px;
  padding-left: 22px;
  font-size: 16px;
  line-height: 1.5;
  color: #4a4a4a;

  code {
    padding: 2px 5px;
    border-radius: 4px;
    background: #ececec;
    font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
    font-size: 14px;
  }
`;

const FootNote = styled.p`
  padding-top: 20px;
  border-top: 1px solid #e7e7e7;
  font-size: 14px;
  line-height: 1.5;
  color: #777;

  a {
    color: #3b80fe;
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;
