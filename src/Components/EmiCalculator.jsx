import { useState } from "react";

const EmiCalculator = () => {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [errors, setErrors] = useState({});

  const calculateEmi = () => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const totalMonths = Number(loanTenure) * 12;

    let newErrors = {};

    if (
      loanAmount.trim() === "" ||
      !Number.isFinite(principal) ||
      principal <= 0
    ) {
      newErrors.loanAmount = "Please enter a valid loan amount";
    }

    if (
      interestRate.trim() === "" ||
      !Number.isFinite(annualRate) ||
      annualRate < 0
    ) {
      newErrors.interestRate = "Please enter a valid interest rate";
    }

    if (
      loanTenure.trim() === "" ||
      !Number.isFinite(totalMonths) ||
      totalMonths <= 0
    ) {
      newErrors.loanTenure = "Please enter a valid loan tenure";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setEmi(null);
      setTotalPayment(0);
      setTotalInterest(0);
      return;
    }

    let calculatedEmi;

    if (monthlyRate === 0) {
      calculatedEmi = principal / totalMonths;
    } else {
      calculatedEmi =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }
    setEmi(calculatedEmi);

    let tPayment = calculatedEmi * totalMonths;
    let tInterest = tPayment - principal;
    setTotalPayment(tPayment);
    setTotalInterest(tInterest);
  };

  const handleReset = () => {
    setLoanAmount("");
    setInterestRate("");
    setLoanTenure("");
    setEmi(null);
    setTotalPayment(0);
    setTotalInterest(0);
    setErrors({});
  };

  return (
    <>
      <div className="container-fluid p-5">
        <div className="row">
          <div className="col-12 col-md-8 col-lg-6 mx-auto">
            <div className="card shadow-sm">
              <div className="card-header">
                <h3 className="text-start  fw-bold">EMI Loan Calculator</h3>
              </div>

              <div className="card-body p-4">
                <div className="text-start">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="loanAmount">
                      Loan Amount (₹)
                    </label>
                    <input
                      id="loanAmount"
                      type="number"
                      className="form-control"
                      placeholder="Enter loan amount"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                    />
                    {errors.loanAmount && (
                      <div className="text-danger mt-1">
                        {errors.loanAmount}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="interestRate">
                      Interest Rate (%)
                    </label>
                    <input
                      id="interestRate"
                      type="number"
                      className="form-control"
                      placeholder="Enter interest rate"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                    />
                    {errors.interestRate && (
                      <div className="text-danger mt-1">
                        {errors.interestRate}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="loanTenure">
                      Loan Tenure (Years)
                    </label>
                    <input
                      id="loanTenure"
                      type="number"
                      className="form-control"
                      placeholder="Enter loan tenure"
                      value={loanTenure}
                      onChange={(e) => setLoanTenure(e.target.value)}
                    />
                    {errors.loanTenure && (
                      <div className="text-danger mt-1">
                        {errors.loanTenure}
                      </div>
                    )}
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={calculateEmi}
                    >
                      Calculate EMI
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  </div>

                  {emi !== null && (
                    <div className="mt-4 p-3 border rounded">
                      <div className="mb-3">
                        <h5 className="fw-bold">Monthly EMI</h5>
                        <h6>₹ {emi.toFixed(2)}</h6>
                      </div>

                      <div className="mb-3">
                        <h5 className="fw-bold">Total Payment</h5>
                        <h6>₹ {totalPayment.toFixed(2)}</h6>
                      </div>

                      <div>
                        <h5 className="fw-bold">Total Interest</h5>
                        <h6>₹ {totalInterest.toFixed(2)}</h6>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmiCalculator;
