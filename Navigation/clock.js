import { useContext, useEffect, useState } from "react";
import { Text } from "react-native";


export default function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString("en-ZA"));
  useEffect(function () {
    let timerid = window.setInterval(() => {
      //
      setTime(new Date().toLocaleTimeString("en-ZA"));
    }, 1000);
    console.log(timerid);
    
    return () => {
      clearInterval(timerid);
    }
  }
    , []);

  return (
    <Text >
      The time is {time}.
    </Text>
  );
}