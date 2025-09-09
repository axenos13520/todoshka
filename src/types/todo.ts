export interface TodoObject {
    title: string;
    text: string;
    done: boolean;
}

export enum ActionType {
    none,
    add,
    remove,
    toggleDone,
}

export interface Action {
    type: ActionType;
    obj: TodoObject;
}
