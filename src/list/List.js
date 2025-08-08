import React from "react";
import Tools from "../components/Tools";
import SimpleList from "./SimpleList";

let arr = [
    {
        id: 1,
        title: "Appoinment for october",
        descr: "The patient is resheduled to october",
        isActive: false
    },
    {
        id: 2,
        title: "Appoinment for november",
        descr: "The patient is resheduled to november",
        isActive: true
    },
    {
        id: 3,
        title: "Appoinment for december",
        descr: "The patient is resheduled to december",
        isActive: false
    }
]


class List extends React.Component {

    // state initialization
    constructor(props) {
        super(props);
        this.state = {
            data: arr,
            activeState: "all"
        };
    }

    onListChange = (evt) => {
        const value = evt.target.value;
        // const newList = arr.filter((item) => {
        //     console.log(value)
        //     if (value === "all") {
        //         return true;
        //     }
        //     if (value === "active") {
        //         return item.isActive === true;
        //     }
        //     if (value === "non-active") {
        //         return item.isActive === false;
        //     }
        //     return false;
        // }
        // );

        //state write
        // this.setState({
        //     data: newList
        // },
        //     () => {
        //         console.log("After setState");
        //     }
        // );

        this.setState({
            activeState: value
        });
    }

    handleDelete = (item) => {
        const newList = this.state.data.filter((element) =>
            element.id !== item.id
        );

        this.setState({
            data: newList
        });

    }

    handleLabelClick = (arg) => {
        this.setState({
            activeState: arg
        });
    }

    handleAdd = (item) =>{
        this.setState({
            data: [item, ...this.state.data]
        });
    }

    render() {
        console.log("Render");

        const {
            data,
            activeState
        } = this.state;


        const newList = this.state.data.filter((item) => {
            if (activeState === "all") {
                return true;
            }
            if (activeState === "active") {
                return item.isActive === true;
            }
            if (activeState === "non-active") {
                return item.isActive === false;
            }
            return false;
        }
        );

        return (
            <Tools onAdd={this.handleAdd} labelValue={activeState} onAction={this.onListChange} count={data.length}> 
                <SimpleList onLabelClick={this.handleLabelClick} data={newList} onAction={this.handleDelete} />
            </Tools>
        );
    }
}

export default List;