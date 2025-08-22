import { calculateInvestmentResults, formatter } from '../util/investment'

export default function Results({ input }) {
    const results = [];
    calculateInvestmentResults(input, results);

    if (results.length === 0) {
        return <p className='center'>Invalid Input data provided.</p>
    }

    const initialInvestment =
        results[0].valueEndOfYear -
        results[0].interest -
        results[0].annualInvestment;


    return (
        <table id='result'>
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Year</th>
                    <th>Interest (Year)</th>
                    <th>Total Intrest</th>
                    <th>Invested capital</th>
                </tr>
            </thead>
            <tbody>
                {results.map((yearData) => {
                    const totalIntrest =
                        yearData.valueEndOfYear -
                        yearData.annualInvestment * yearData.year -
                        initialInvestment;

                    const totalAmountInvested = yearData.valueEndOfYear - totalIntrest;
                    return (
                        <tr key={yearData.year}>
                            <td>{yearData.year}</td>
                            <td>{formatter.format(yearData.valueEndOfYear)}</td>
                            <td>{formatter.format(yearData.interest)}</td>
                            <td>{formatter.format(totalIntrest)}</td>
                            <td>{formatter.format(totalAmountInvested)}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    )
}