function generateHash(alias = "t") {

  return `
    TO_HEX(
      SHA256(
        TO_JSON_STRING(
          (SELECT AS STRUCT ${alias}.* EXCEPT (
            order_date,
            unit_price
          ))
        )
      )
    )
  `;
}

module.exports = {
  generateHash
};