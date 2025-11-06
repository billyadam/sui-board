module board::board {
  use std::string::String;

  public struct Board has key{
    id: UID,
    name: String,
    messages: vector<Message>
  }

  public struct Message has key, store {
    id: UID,
    owner: address, 
    display_name: String,
    message: String,
  }

  public fun create(ctx: &mut TxContext) {
    transfer::share_object(Board {
      id: object::new(ctx),
      name: "Hhdskfsf",
      messages: vector::empty<Message>()
    })
  }

  public fun create_board(name: String, ctx: &mut TxContext) {
    transfer::share_object(Board {
      id: object::new(ctx),
      name: name,
      messages: vector::empty<Message>()
    })
  }

  public fun post_messagge(
    ctx: &mut TxContext,
    owner: address,
    display_name: String,
    message: String,
    board: &mut Board) {

    let new_msg = Message{
      id: object::new(ctx),
      display_name: display_name,
      owner: owner,
      message: message
    };
    board.messages.push_back(new_msg);
  }

}