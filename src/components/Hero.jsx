import InputField from "../components/InputField";

const suggestions = [
  "Where is my order?",
  "Suggest products for me",
  "Estimated delivery time for my order",
  "When will I get my refund?",
  "Track my shipment",
  "Why hasn’t my order arrived yet?",
  "How do I return a product?",
  "What is your return policy?",
  "Can I exchange an item?",
  "Can I change my delivery address?",
  "What payment methods do you accept?",
];

const Hero = ({ setMessages, setChatBegin, messages }) => {
  return (
    <>

    <div className="flex justify-center items-center w-[85vw]">
      <div className="w-[30%] border-r flex flex-col justify-center items-center pr-10 border-gray-300">
        <img className="w-[60%] mb-10" src="logo.png" alt="logo" />
        <h1 className="font-semibold text-(--text-main) text-2xl text-center mb-4">
          Welcome to BuyBuddy
        </h1>
        <p className="text-(--text-light) text-center">Hey! Ready to explore awesome products? Ask me anything!</p>
      </div>
      <div className="w-[70%] flex justify-end items-center flex-wrap m-12 gap-4">
        {suggestions.map((suggestion, index) => (
          <button
            className="text-blue-500 border border-blue-600 rounded-full px-3 py-2 cursor-pointer transition duration-200 ease-in-out hover:text-white hover:bg-blue-500"
            key={index}
            onClick={() => {
              setMessages((prev) => [
                ...prev,
                { role: "user", text: suggestion },
              ]);
              setChatBegin(true);
            }}
          >
            {suggestion}
          </button>
        ))}
        <InputField setChatBegin={setChatBegin} setMessages={setMessages} messages={messages} />
      </div>
    </div>    
    </>
  );
};

export default Hero;
