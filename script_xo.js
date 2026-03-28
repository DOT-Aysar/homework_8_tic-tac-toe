 const container = [
    ['', '' , ''],
    ['', '' , ''],
    ['', '' , '']
 ]

 const mainbody = $("body")

 const body = $("#container")
 body.css({
    display : "grid",
    gridTemplateColumns : "repeat(3, 1fr)",
    gap : "5px",
 })

 let currentPlayer = "X"

  container.forEach((cont ,index)=>{
    for (let index = 0; index < cont.length; index++) {
        const element = cont[index];
        const box = $(`
            <div class="box"></div>
            `)
            box.css({
             border : "1px solid" ,
             height : "120px",  
             width : "120px", 
             backgroundColor : "white",
                display : "flex",
             justifyContent : "center",
                alignItems : "center",
                fontSize : "50px",
                cursor : "pointer",
                borderColor : "black",
                color : "#ffc800",
                borderRadius : "10px"

            })
            cont[index] = box
            body.append(box)
            box.on("click", ()=>{
                box.text(currentPlayer)
                    currentPlayer = currentPlayer === "X" ? "O" : "X"
                    const result = checkWin()
                    if (result) {  
                    const winnerbox = $(`<div class="winnerboxBackground"> 
                         ${result} 
                    </div>`)
                    winnerbox.css({
                       width: "100%",                       
                        height: "100px",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        color: "#ffc800",
                        zIndex: "999",
                        position: "absolute",
                        textAlign: "center",
                        fontSize: "30px",
                        fontWeight: "bold",
                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                        padding: "20px",
                        borderRadius: "10px"
                    })
                    mainbody.append(winnerbox)   
                }
                     
  }
  )
    }})
  const checkWin = () => {
                    if (container[0][0].text() === container[0][1].text() && container[0][1].text() === container[0][2].text() && container[0][0].text() !== '') {
                        return container[0][0].text() + " wins!"
                    }
                    if (container[1][0].text() === container[1][1].text() && container[1][1].text() === container[1][2].text() && container[1][0].text() !== "") {
                        return container[1][0].text() + " wins!"
                    }
                    if (container[2][0].text() === container[2][1].text() && container[2][1].text() === container[2][2].text() && container[2][0].text() !== "") {
                        return container[2][0].text() + " wins!"
                    }
                    if (container[0][0].text() === container[1][0].text() && container[1][0].text() === container[2][0].text() && container[0][0].text() !== "") {
                        return container[0][0].text() + " wins!"
                    }
                    if (container[0][1].text() === container[1][1].text() && container[1][1].text() === container[2][1].text() && container[0][1].text() !== "") {
                        return container[0][1].text() + " wins!"
                    }
                    if (container[0][2].text() === container[1][2].text() && container[1][2].text() === container[2][2].text() && container[0][2].text() !== "") {
                        return container[0][2].text() + " wins!"
                    }
                    if (container[0][0].text() === container[1][1].text() && container[1][1].text() === container[2][2].text() && container[0][0].text() !== "") {
                        return container[0][0].text() + " wins!"
                    }
                    if (container[0][2].text() === container[1][1].text() && container[1][1].text() === container[2][0].text() && container[0][2].text() !== "") {
                        return container[0][2].text() + " wins!"
                    }
  }
