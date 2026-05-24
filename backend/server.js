const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/health", (_, res) => {
  res.json({
    status: "healthy",
    service: "PursuitIQ Orchestrator"
  })
})

app.post("/execute-agent", async (req, res) => {
  const { agent } = req.body

  console.log(`Executing ${agent}`)

  await new Promise((r) =>
    setTimeout(r, 2000)
  )

  res.json({
    success: true,
    output: `${agent} execution completed`
  })
})

app.listen(4000, () => {
  console.log(
    "PursuitIQ orchestrator running on 4000"
  )
})
