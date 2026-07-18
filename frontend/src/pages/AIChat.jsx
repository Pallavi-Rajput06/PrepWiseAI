import { useState ,useEffect} from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";


const AIChat = () => {

  const [message, setMessage] = useState("");
  const [chats, setChats] =
  useState([]);

const [loading, setLoading] =
  useState(false);

 const handleSend = async () => {

	if (!message.trim()) return;
  
	try {
  
	  setLoading(true);
  
	  const response =
		await API.post(
		  "/chat",
		  {
			message,
		  }
		);
  
	  setChats((prev) => [
      ...prev,
      {
        question: message,
        answer: response.data.reply,
      },
    ]);
    
    setMessage("");
  
	} catch (error) {
  
	  console.log(error);
  
	} finally {
  
	  setLoading(false);
	}
  };


  const fetchHistory = async () => {

    try {
  
      const response =
        await API.get(
          "/chat/history"
        );
  
      setChats(
        response.data.chats
      );
  
    } catch (error) {
  
      console.log(error);
  
    }
  };
  
  const deleteChats = async () => {
  
    try {
  
      await API.delete(
        "/chat/delete"
      );
  
      setChats([]);
  
    } catch (error) {
  
      console.log(error);
  
    }
  };
  
  useEffect(() => {
  
    fetchHistory();
  
  }, []);







  return (
    <div className="flex bg-black text-white">

      <Sidebar />

      <div className="flex-1 pl-[300px] p-10">

        <h1 className="text-5xl font-bold mb-6">
          AI Career Assistant 🤖
        </h1>

        <div className="border border-white/10 bg-white/5 rounded-3xl h-[70vh] flex flex-col">
          <div className="mb-6 pt-4 px-5 text-gray-400">
            Ask anything about coding, interviews, careers, DSA, React, Backend etc.
          </div>

        











<div className="flex-1 overflow-y-auto p-6 space-y-6">
{chats.map((chat, index) => (

<div
  key={index}
  className="space-y-4"
>

  {/* USER MESSAGE */}

  <div className="flex justify-end">

    <div className="bg-orange-500 text-white max-w-[70%] p-4 rounded-2xl">

      <p>{chat.question}</p>

    </div>

  </div>

  {/* AI MESSAGE */}

  <div className="flex justify-start">

    <div className="bg-black/40 border border-white/10 max-w-[80%] p-4 rounded-2xl text-gray-300 whitespace-pre-wrap break-words leading-8">

      {chat.answer}

    </div>

  </div>

</div>

))}

</div>


<div className="border-t border-white/10 p-4">

  <div className="flex gap-3">

    <textarea
      value={message}
      onChange={(e) =>
        setMessage(e.target.value)
      }
      placeholder="Ask anything..."
      className="flex-1 h-16 bg-black/40 border border-white/10 rounded-2xl p-4 resize-none"
    />

    <button
      onClick={handleSend}
      className="bg-orange-500 hover:bg-orange-600 px-6 rounded-2xl"
    >
      {
        loading
          ? "..."
          : "Send"
      }
    </button>

    <button
      onClick={deleteChats}
      className="border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-6 rounded-2xl"
    >
      🗑
    </button>

  </div>

</div>







        </div>

      </div>

    </div>
  );
};

export default AIChat;