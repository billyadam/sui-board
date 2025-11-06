import { Transaction } from "@mysten/sui/transactions";
import { Button, Container } from "@radix-ui/themes";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { useNetworkVariable } from "./networkConfig";
import ClipLoader from "react-spinners/ClipLoader";
import { useState } from "react";

export function CreateBoard({
  onCreated,
}: {
  onCreated: (id: string) => void;
}) {
  const [boardName, setBoardName] = useState("");

  const boardPackageId = useNetworkVariable("counterPackageId");
  const suiClient = useSuiClient();
  const {
    mutate: signAndExecute,
    isSuccess,
    isPending,
  } = useSignAndExecuteTransaction();

  function create(boardName: string) {
    const tx = new Transaction();

    tx.moveCall({
      arguments: [tx.pure.string(boardName)], 
      target: `${boardPackageId}::board::create_board`,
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
      <label> Board Name</label>
      <input 
        id="boardName"
        value={boardName}
        onChange={(e) => setBoardName(e.target.value)}
        placeholder="Type Board Name here..."
        />

      <Button
        size="3"
        onClick={() => {
          create(boardName);
        }}
        disabled={isSuccess || isPending}
      >
        {isSuccess || isPending ? <ClipLoader size={20} /> : "Create Board"}
      </Button>


      <Button
        size="3"
        onClick={() => {
          create(boardName);
        }}
        disabled={isSuccess || isPending}
      >
        {isSuccess || isPending ? <ClipLoader size={20} /> : "Join Board"}
      </Button>

    </Container>
  );
}
