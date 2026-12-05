import { plan } from "./attendance.js"

const $ = (id) => document.getElementById(id)

function percent(rate) {
  return `${Math.round(rate * 1000) / 10}%`
}

function render(result) {
  const box = $("result")
  box.replaceChildren()
  const title = document.createElement("p")
  title.className = "rate"
  const detail = document.createElement("p")

  if (result.status === "empty") {
    title.textContent = "No classes yet"
    detail.textContent = "The count starts when the first hour is held."
  } else if (result.status === "safe") {
    title.textContent = percent(result.rate)
    detail.textContent =
      result.canMiss === 0
        ? "You are on 75%. Miss one class and you drop under."
        : `You can miss ${result.canMiss} more ${result.canMiss === 1 ? "class" : "classes"} and stay at 75%.`
  } else {
    title.textContent = percent(result.rate)
    detail.textContent = `Attend the next ${result.mustAttend} ${result.mustAttend === 1 ? "class" : "classes"} without missing one. That lands you on 75%.`
  }
  box.append(title, detail)
}

$("form").addEventListener("submit", (event) => {
  event.preventDefault()
  const conducted = Number($("held").value)
  const attended = Number($("attended").value)
  const result = plan(conducted, attended)
  if (result.status === "invalid") {
    $("error").textContent = "Attended classes cannot be more than classes held, and both are whole numbers."
    $("result").replaceChildren()
    return
  }
  $("error").textContent = ""
  render(result)
})

$("form").requestSubmit()
