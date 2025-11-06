import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { isValidSuiObjectId } from "@mysten/sui/utils";
import { Box, Container, Flex, Heading, Button } from "@radix-ui/themes";
import { useState } from "react";
import { Board } from "./Board";

import { CreateBoard } from "./CreateBoard";
import { PostMessage } from "./PostMessage";

function App() {
  const currentAccount = useCurrentAccount();
  const [counterId, setCounter] = useState(() => {
    const hash = window.location.hash.slice(1);
    return isValidSuiObjectId(hash) ? hash : null;
  });

  return (
    <>
      <Flex
        position="sticky"
        px="4"
        py="2"
        justify="between"
        style={{
          borderBottom: "1px solid var(--gray-a2)",
        }}
      >
        <Box>
          <Heading>Announcement Board</Heading>
        </Box>

        <Box>
          <ConnectButton />
        </Box>
      </Flex>
      <Container>
        <Container
          mt="5"
          pt="2"
          px="4"
          style={{ background: "var(--gray-a2)", minHeight: 500 }}
        >
          {currentAccount ? (

            counterId ? (
              <div>
                <Board id={counterId}/>
                <br />
                <PostMessage id={counterId}
                  onCreated={(id) => {
                      location.reload()
                  }}
                />
              </div>
            ) : (
              <div>
                <CreateBoard 
                  onCreated = { (id) => {
                    window.location.hash = id
                    setCounter(id)
                  }}
                />
              </div>
            )

           
            
          ) : (
            <Heading>Please connect your wallet</Heading>
          )}
        </Container>
      </Container>
    </>
  );
}

export default App;
