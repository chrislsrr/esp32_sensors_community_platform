import React from 'react'
import HighchartsReact from 'highcharts-react-official'
import Highcharts from 'highcharts/highstock'
const Chart = (props) => {
  const {
    options = {
      charts: {
        panning: {
          enable: true
        },
        zooming: {
          type: 'x'
        }
      },
      rangeSelector: {
        inputEnabled: false,
        enabled : false,
      },
      navigator: {
        enabled: true,
      },
      title : {
        text: "",
      },
      xAxis: {
        labels: {
          enabled: false,
        }
      },
      tooltip: {
        backgroundColor: '#aff',
        xDateFormat: 'zzz',
      }
    },
    series = [],
  } = props

  return (
    <HighchartsReact
      highcharts={Highcharts}
      constructorType={'stockChart'}
      options={{...options, series: series}}
    />
  )
};
export default Chart