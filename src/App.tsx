import { useState } from "react";
import TodoList from "./components/TodoList";
import { Action, ActionType } from "./types/todo";

function App() {
    const [action, setAction] = useState<Action>({
        type: ActionType.none,
        obj: { title: "", text: "", done: false },
    });

    const [value, setValue] = useState("");
    const [focused, setFocused] = useState(false);

    const isFilled = () => value != "" || focused;

    const tryAddElement = () => {
        setAction({
            type: ActionType.add,
            obj: { title: value, text: "Edit this text", done: false },
        });

        setValue("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            tryAddElement();
        }
    };

    return (
        <div className="pt-5 w-lvw min-h-lvh h-full bg-blue-400">
            <div className="mx-auto w-3/5">
                <div className="relative mb-2 px-2 pt-7 pb-4 bg-white rounded-xl shadow-black/20 shadow-lg">
                    <div className="flex flex-row w-full h-10">
                        <input
                            className="p-2 w-full border-0 outline-0 bg-gray-100 text-gray-700 rounded-md"
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            onKeyDown={handleKeyDown}
                        />
                        <button
                            className="ml-5 min-h-10 bg-green-300 text-2xl text-white font-bold rounded-md cursor-pointer 
                            hover:bg-green-400 transition-all duration-200"
                            style={
                                isFilled()
                                    ? { minWidth: "40px" }
                                    : { minWidth: "0px", fontSize: 0 }
                            }
                            onClick={() => tryAddElement()}
                        >
                            +
                        </button>
                    </div>
                    <p
                        className="absolute select-none pointer-events-none text-gray-500 transition-all duration-200"
                        style={
                            isFilled()
                                ? { top: "4px", left: "8px", fontSize: "1rem" }
                                : {
                                      top: "38px",
                                      left: "14px",
                                      fontSize: "0.8rem",
                                  }
                        }
                    >
                        {isFilled() ? "Type your task:" : "Type your task..."}
                    </p>
                </div>
                <TodoList
                    action={action}
                    setAction={setAction}
                    elementHeight={70}
                    margin={10}
                />
            </div>
        </div>
    );
}

export default App;
