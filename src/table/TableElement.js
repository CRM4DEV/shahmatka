import React, { useState, useEffect } from 'react'


const TableElement = (object) => {
    const [color, setColor] = useState(object.bar_color)

    useEffect(() => {
        const hexToRgba = (hex) => {
            // convert hex to RGB values
            const r = parseInt(hex?.substring(1, 3), 16);
            const g = parseInt(hex?.substring(3, 5), 16);
            const b = parseInt(hex?.substring(5, 7), 16);

            // create RGBA string
            const rgba = `rgba(${r}, ${g}, ${b}, 0.30)`;
            setColor(rgba);
        }

        hexToRgba(color);
    }, [color]);
    return (
        <div className='table_values flex a-center' id={object.id}>
            <div className='table_name' style={{ background: `${color}` }}>{object.section}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.floor}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.number_on_floor}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.number}</div>
            <div className='table_name' style={{ background: `${color}`, borderLeft: `4px solid ${object.bar_color}` }}>{object.status}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.room_amount}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.price}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.cost}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.view_real_estate}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.layout}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.total_area}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.bringed_area}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.kitchen_area}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.total_area_bti}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.bringed_area_bti}</div>
            <div className='table_name' style={{ background: `${color}` }}>{object.kitchen_area_bti}</div>
        </div>
    )
}

export default TableElement