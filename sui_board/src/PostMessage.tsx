import { Transaction } from "@mysten/sui/transactions";
import { Button, Container } from "@radix-ui/themes";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { useNetworkVariable } from "./networkConfig";
import ClipLoader from "react-spinners/ClipLoader";
import { useState } from "react";

export function PostMessage({
  onCreated, id
}: {
  onCreated: (id: string) => void;
  id: string
}) {
  // const [boardId, setBoardId] = useState("");
  const [username, setUserName] = useState("");
  const [message, setMessage] = useState("");

  const boardPackageId = useNetworkVariable("counterPackageId");
  const suiClient = useSuiClient();
  const {
    mutate: signAndExecute,
    isSuccess,
    isPending,
  } = useSignAndExecuteTransaction();

  function post_message(display_name: string, message: string) {
    const tx = new Transaction();
    console.log(display_name)
    console.log(message)
    console.log(id)

    tx.moveCall({
      arguments: [tx.pure.string(display_name), tx.pure.string(message), tx.object(id)], 
      target: `${boardPackageId}::board::post_message`,
    });

    signAndExecute(
      {
        transaction: tx,
      },
      {
        onSuccess: async ({ digest }) => {
          const { effects } = await suiClient.waitForTransaction({
            digest: digest,
            options: {
              showEffects: true,
            },
          });

          onCreated(effects?.created?.[0]?.reference?.objectId!);
        },
      },
    );
  }

  return (
    <Container>
      <input
        id="username"
        value={username}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Insert Your Name"
      />
      <br />
      <input 
        id="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Insert Message here..."
        />

      <br />
      <Button
        size="3"
        onClick={() => {
          post_message(username, message);
        }}
      >
        Send
      </Button>


      {/* <Button
        size="3"
        onClick={() => {
          create(boardName);
        }}
        disabled={isSuccess || isPending}
      >
        {isSuccess || isPending ? <ClipLoader size={20} /> : "Join Board"}
      </Button> */}

    </Container>
  );
}
