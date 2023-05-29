import React from 'react'
import TableElement from './TableElement';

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
                <TableElement {...object} />
            ))}
        </div>
    )
}

export default Table;