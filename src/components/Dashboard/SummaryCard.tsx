import React from "react";

type SummaryCardProps = {
    title: string;
    value: number | undefined;
    backgroundColor: string;
};

const SummaryCard: React.FC<SummaryCardProps> = ({
    title,
    value,
    backgroundColor,
}) => {

    return (

        <div
            style={{
                background: backgroundColor,
                color: "white",
                padding: "20px",
                borderRadius: "30px",
                width: "220px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
        >

            <h3 style={{ color: "white" }}>
                {title}
            </h3>

            <h1 style={{ color: "white" }}>
                {value}
            </h1>

        </div>

    );

};

export default SummaryCard;