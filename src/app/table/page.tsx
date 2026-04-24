"use client";

import Table, { type DataTableGroup } from "./table";

const TABLE_GROUPS: DataTableGroup[] = [
    {
        name: "Item",
        color: "#7aa2f7",
        superGroupName: "Text Fields",
        superGroupColor: "#4f83d1",
        columns: [
            {
                dataKey: "Name",
                minWidth: 110,
                initialWidth: 180,
                filterType: "text",
            },
            {
                dataKey: "Category",
                minWidth: 90,
                initialWidth: 130,
                filterType: "text",
            },
        ],
    },
    {
        name: "State",
        color: "#8bd3a7",
        superGroupName: "Signals",
        superGroupColor: "#4fa36b",
        columns: [
            {
                dataKey: "Featured",
                minWidth: 70,
                initialWidth: 80,
                filterType: "feature",
            },
        ],
    },
    {
        name: "Metric",
        color: "#f2b36d",
        superGroupName: "Signals",
        superGroupColor: "#4fa36b",
        columns: [
            {
                dataKey: "Score",
                minWidth: 70,
                initialWidth: 80,
                filterType: "numeric-heatmap",
            },
        ],
    },
];

const TABLE_DATA_URL = "/classtable.json";
const TABLE_TITLE = "Data Table Showcase";

export default function TableShowcasePage() {
    return (
        <div className="size-full">
            <Table groups={TABLE_GROUPS} dataUrl={TABLE_DATA_URL} title={TABLE_TITLE} />
        </div>
    );
}
