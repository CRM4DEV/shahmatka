import React from 'react'

const Table = ({ objects }) => {
    const table = ["Секция", "Этаж", "Номер на этаже", "Номер / Наименование", "Статус", "К", "Цена, руб.", "Стоимость, руб.", "Вид", "Планировка", "Общая площадь, м2:", "Приведенная площадь, м2:", "Площадь кухни, м2:", "Общая пл.(БТИ), м2:", "Приведен. пл. (БТИ), м2:", "Площадь кухни (БТИ), м2:"]
    return (
        <div className="table">
            <div className='table_names flex a-center'>
                {table?.map((name) => (
                    <div className='table_name'>{name}</div>
                ))}
            </div>
            {objects?.map((object) => (
                <div className='table_values flex a-center' id={object.id}>
                    <div className='table_name'>{object.section}</div>
                    <div className='table_name'>{object.floor}</div>
                    <div className='table_name'>{object.number_on_floor}</div>
                    <div className='table_name'>{object.number}</div>
                    <div className='table_name'>{object.status}</div>
                    <div className='table_name'>{object.room_amount}</div>
                    <div className='table_name'>{object.price}</div>
                    <div className='table_name'>{object.cost}</div>
                    <div className='table_name'>{object.view_real_estate}</div>
                    <div className='table_name'>{object.layout}</div>
                    <div className='table_name'>{object.total_area}</div>
                    <div className='table_name'>{object.bringed_area}</div>
                    <div className='table_name'>{object.kitchen_area}</div>
                    <div className='table_name'>{object.total_area_bti}</div>
                    <div className='table_name'>{object.bringed_area_bti}</div>
                    <div className='table_name'>{object.kitchen_area_bti}</div>
                </div>
            ))}
        </div>
    )
}

export default Table