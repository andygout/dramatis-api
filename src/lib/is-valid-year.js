const YEAR_MIN_VALUE = -9999;
const YEAR_MAX_VALUE = 9999;

const isValidYear = (year) => Boolean(parseInt(year) && year >= YEAR_MIN_VALUE && year <= YEAR_MAX_VALUE);

export { YEAR_MIN_VALUE, YEAR_MAX_VALUE };
export default isValidYear;
