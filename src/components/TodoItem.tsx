import { Dispatch, SetStateAction, useEffect, useState } from "react";
import basket from "./assets/backet.png";
import { Action, ActionType } from "../types/todo";

export default function TodoItem({
    title,
    text,
    done,
    setAction,
    className = "",
    style = {},
}: {
    title: string;
    text: string;
    done: boolean;
    setAction: Dispatch<SetStateAction<Action>>;
    className?: string;
    style?: { [key: string]: string };
}) {
    const [isRemoving, setIsRemoving] = useState(false);
    const [isNew, setIsNew] = useState(true);
    const [textValue, setTextValue] = useState(text);

    useEffect(() => {
        const timer = requestAnimationFrame(() => setIsNew(false));
        return () => cancelAnimationFrame(timer);
    }, []);

    const getObj = () => ({
        title: title,
        text: text,
        done: done,
    });

    const toggleDone = () => {
        setAction({
            type: ActionType.toggleDone,
            obj: getObj(),
        });
    };

    const removeElement = () => {
        setIsRemoving(true);
        new Promise((res) => setTimeout(res, 200)).then(() => {
            setAction({
                type: ActionType.remove,
                obj: getObj(),
            });
        });
    };

    return (
        <div
            className={
                `absolute flex flex-row mt-4 p-2 w-full ${done ? "bg-green-200 opacity-90" : "bg-white"} rounded-xl
                shadow-black/20 shadow-lg transition-all duration-200 linear ${isNew ? "-translate-x-full opacity-0" : ""} 
                ${isRemoving ? "translate-x-full opacity-0" : ""} ` + className
            }
            style={style}
        >
            <div className="w-full">
                <h2 className="text-xl text-blue-900 font-semibold">{title}</h2>
                <div className="h-px w-2/5 bg-gradient-to-r from-blue-950 to-transparent"></div>
                <input
                    className="outline-none"
                    value={textValue}
                    onChange={(e) => setTextValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key == "Enter") {
                            e.currentTarget.blur();
                        }
                    }}
                    onFocus={(e) => e.currentTarget.select()}
                    type="text"
                />
            </div>
            <button
                className="my-auto bg-green-300 h-10 p-1 aspect-square rounded-md cursor-pointer text-2xl hover:text-3xl 
                            text-green-800 transition-all duration-200"
                onClick={() => toggleDone()}
            >
                ✔
            </button>
            <button
                className="ml-4 my-auto bg-red-300 h-10 p-1 aspect-square rounded-md cursor-pointer"
                onClick={() => removeElement()}
            >
                <img
                    className="active:scale-100 hover:scale-125 transition-transform duration-200"
                    src={basket}
                    alt="remove"
                />
            </button>
        </div>
    );
}
