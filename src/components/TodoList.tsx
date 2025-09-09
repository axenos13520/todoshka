import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Action, ActionType, TodoObject } from "../types/todo";
import TodoItem from "./TodoItem";

interface Vector2 {
    x: number;
    y: number;
}

export default function TodoList({
    action,
    setAction,
    elementHeight,
    margin,
}: {
    action: Action;
    setAction: Dispatch<SetStateAction<Action>>;
    elementHeight: number;
    margin: number;
}) {
    const [elements, setElements] = useState<TodoObject[]>([]);
    const [positions, setPositions] = useState<{ [key: string]: Vector2 }>({});

    useEffect(() => {
        const sortElements = (newElements: TodoObject[]) => {
            const newPositions: { [key: string]: Vector2 } = {};

            const undoneElements = newElements.filter((el) => !el.done);
            const doneElements = newElements.filter((el) => el.done);

            let currentY = 0;

            undoneElements.forEach((el) => {
                newPositions[el.title] = { x: 0, y: currentY };
                currentY += elementHeight + margin;
            });

            doneElements.forEach((el) => {
                newPositions[el.title] = { x: 0, y: currentY };
                currentY += elementHeight + margin;
            });

            setPositions(newPositions);
        };

        if (action.type === ActionType.add) {
            let unique = true;

            elements.forEach((el) => {
                if (el.title == action.obj.title) unique = false;
            });

            if (action.obj.title.trim() !== "" && unique) {
                const newElements = [action.obj, ...elements];

                setElements(newElements);
                sortElements(newElements);
            }
        } else if (action.type === ActionType.toggleDone) {
            setElements((prev) => {
                const newElements = prev.map((el) =>
                    el.title === action.obj.title
                        ? { title: el.title, text: el.text, done: !el.done }
                        : el,
                );

                sortElements(newElements);

                return newElements;
            });
        } else if (action.type === ActionType.remove) {
            setElements((prev) => {
                const newElements = prev.filter(
                    (el) => el.title != action.obj.title,
                );

                sortElements(newElements);

                return newElements;
            });
        }

        if (action.type != ActionType.none)
            setAction({
                type: ActionType.none,
                obj: { title: "", text: "", done: false },
            });
    }, [action, elements, setAction, elementHeight, margin, positions]);

    return (
        <div className="relative">
            {elements.map((el) => (
                <TodoItem
                    key={el.title}
                    title={el.title}
                    text={el.text}
                    done={el.done}
                    setAction={setAction}
                    style={{
                        minHeight: `${elementHeight}px`,
                        maxHeight: `${elementHeight}px`,
                        top: `${positions[el.title].y}px`,
                        left: `${positions[el.title].x}px`,
                    }}
                />
            ))}
        </div>
    );
}
