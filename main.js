function soma(event)
{
    event.preventDefault()

    const n1 = document.querySelector("#n1").valueAsNumber
    const n2 = document.querySelector("#n2").valueAsNumber

    let soma

    if(n1 !== "" && n2 !== "")
    {
        soma = n1 + n2
    }

    const paragrafoResultado = document.querySelector("#resultado")
    paragrafoResultado.innerHTML = `Soma: ${soma}`
}