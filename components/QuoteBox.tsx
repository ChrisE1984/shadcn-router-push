"use client"

import { useRouter } from "next/navigation";
import { useState } from "react"
import { Input } from "./ui/input";
import { Button } from "./ui/button";

//anytome the state is being changed we need "use client", this means the browser runs it and not the server

const QuoteBox = () => {

    //this is what is typed in the box
    const [address, setAddress] = useState("");

    //useRouter is a hook, so it goes at the top with useState
    const router = useRouter()

    // this function will run when the button is clicked
    const handleQuote = (): void => {
        if (address === ""){
            return;
        }
        router.push("/pages/services")
    }

  return (
    <div className="mt-6 flex max-w-md gap-2">
        <Input
        value={address}
        onChange={(event)=> setAddress(event.target.value)}
        placeholder="Enter street address"
        />
        <Button onClick={handleQuote}>Get a Quote</Button>

    </div>
  )
}

export default QuoteBox