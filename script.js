// #region -> Variables
//P = Pawn
//N = knight
//K = King
//Q = Queen
//B = Bishop
//R = Rook

//a = h
//b = g
//c = f
//d = e
//e = d
//f = c
//g = b
//h = a
var move = 'white';
var clickNum = 0;
var select = [];
var gray = [];
var selectCoord = '';
var selectPiece = '';
var selectPieceUniversal = '';
var grayBoard = {
    'a1': '', 'a2': '', 'a3': '', 'a4': '', 'a5': '', 'a6': '', 'a7': '', 'a8': '', 
    'b1': '', 'b2': '', 'b3': '', 'b4': '', 'b5': '', 'b6': '', 'b7': '', 'b8': '', 
    'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
    'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
    'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
    'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
    'g1': '', 'g2': '', 'g3': '', 'g4': '', 'g5': '', 'g6': '', 'g7': '', 'g8': '',
    'h1': '', 'h2': '', 'h3': '', 'h4': '', 'h5': '', 'h6': '', 'h7': '', 'h8': ''};

const blankBoard = {
    'a1': '', 'a2': '', 'a3': '', 'a4': '', 'a5': '', 'a6': '', 'a7': '', 'a8': '', 
    'b1': '', 'b2': '', 'b3': '', 'b4': '', 'b5': '', 'b6': '', 'b7': '', 'b8': '', 
    'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
    'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
    'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
    'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
    'g1': '', 'g2': '', 'g3': '', 'g4': '', 'g5': '', 'g6': '', 'g7': '', 'g8': '',
    'h1': '', 'h2': '', 'h3': '', 'h4': '', 'h5': '', 'h6': '', 'h7': '', 'h8': ''};
var invert = {
    'a1':'h8','a2':'h7','a3':'h6','a4':'h5','a5':'h4','a6':'h3','a7':'h2','a8':'h1',
    'b1':'g8','b2':'g7','b3':'g6','b4':'g5','b5':'g4','b6':'g3','b7':'g2','b8':'g1',
    'c1':'f8','c2':'f7','c3':'f6','c4':'f5','c5':'f4','c6':'f3','c7':'f2','c8':'f1',
    'd1':'e8','d2':'e7','d3':'e6','d4':'e5','d5':'e4','d6':'e3','d7':'e2','d8':'e1',
    'e1':'d8','e2':'d7','e3':'d6','e4':'d5','e5':'d4','e6':'d3','e7':'d2','e8':'d1',
    'f1':'c8','f2':'c7','f3':'c6','f4':'c5','f5':'c4','f6':'c3','f7':'c2','f8':'c1',
    'g1':'b8','g2':'b7','g3':'b6','g4':'b5','g5':'b4','g6':'b3','g7':'b2','g8':'b1',
    'h1':'a8','h2':'a7','h3':'a6','h4':'a5','h5':'a4','h6':'a3','h7':'a2','h8':'a1',
};


var white = {
'a1': '', 'a2': '', 'a3': '', 'a4': '', 'a5': '', 'a6': '', 'a7': '', 'a8': '', 
'b1': '', 'b2': '', 'b3': '', 'b4': '', 'b5': '', 'b6': '', 'b7': '', 'b8': '', 
'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
'g1': 'P', 'g2': 'P', 'g3': 'P', 'g4': 'P', 'g5': 'P', 'g6': 'P', 'g7': 'P', 'g8': 'P',
'h1': 'R', 'h2': 'N', 'h3': 'B', 'h4': 'Q', 'h5': 'K', 'h6': 'B', 'h7': 'N', 'h8': 'R'};

var black = {
'a1': 'R', 'a2': 'N', 'a3': 'B', 'a4': 'Q', 'a5': 'K', 'a6': 'B', 'a7': 'N', 'a8': 'R', 
'b1': 'P', 'b2': 'P', 'b3': 'P', 'b4': 'P', 'b5': 'P', 'b6': 'P', 'b7': 'P', 'b8': 'P', 
'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
'g1': '', 'g2': '', 'g3': '', 'g4': '', 'g5': '', 'g6': '', 'g7': '', 'g8': '',
'h1': '', 'h2': '', 'h3': '', 'h4': '', 'h5': '', 'h6': '', 'h7': '', 'h8': ''
};
var switchBoard = {
'a1': 'R', 'a2': 'N', 'a3': 'B', 'a4': 'Q', 'a5': 'K', 'a6': 'B', 'a7': 'N', 'a8': 'R', 
'b1': 'P', 'b2': 'P', 'b3': 'P', 'b4': 'P', 'b5': 'P', 'b6': 'P', 'b7': 'P', 'b8': 'P', 
'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
'g1': 'P', 'g2': 'P', 'g3': 'P', 'g4': 'P', 'g5': 'P', 'g6': 'P', 'g7': 'P', 'g8': 'P',
'h1': 'R', 'h2': 'N', 'h3': 'B', 'h4': 'Q', 'h5': 'K', 'h6': 'B', 'h7': 'N', 'h8': 'R'
};

var board ={
'a1': 'bR', 'a2': 'bN', 'a3': 'bB', 'a4': 'bQ', 'a5': 'bK', 'a6': 'bB', 'a7': 'bN', 'a8': 'bR', 
'b1': 'bP', 'b2': 'bP', 'b3': 'bP', 'b4': 'bP', 'b5': 'wP', 'b6': 'bP', 'b7': 'bP', 'b8': 'bP', 
'c1': '', 'c2': '', 'c3': '', 'c4': '', 'c5': '', 'c6': '', 'c7': '', 'c8': '',
'd1': '', 'd2': '', 'd3': '', 'd4': '', 'd5': '', 'd6': '', 'd7': '', 'd8': '',
'e1': '', 'e2': '', 'e3': '', 'e4': '', 'e5': '', 'e6': '', 'e7': '', 'e8': '',
'f1': '', 'f2': '', 'f3': '', 'f4': '', 'f5': '', 'f6': '', 'f7': '', 'f8': '',
'g1': 'wP', 'g2': 'wP', 'g3': 'wP', 'g4': 'wP', 'g5': 'wP', 'g6': 'wP', 'g7': 'wP', 'g8': 'wP',
'h1': 'wR', 'h2': 'wN', 'h3': 'wB', 'h4': 'wQ', 'h5': 'wK', 'h6': 'wB', 'h7': 'wN', 'h8': 'wR'};
//#endregion
function gameOver(x){
    alert("Game Over");
    for (let i=1; i<9; i++){
        for (let x=1; x<9; x++)
        {
            var z = String.fromCharCode(96+i) + String(x);
            board[z] = '';
            white[z] = '';
            black[z] = '';
            // window.location.href = "gameover.html";
            
        }
    }
}
function clickTwo(x){
    //reset gray pieces
    clearGray();
    //change piece on global board

    board[x] = '';
    board[selectCoord] = '';
    
    board[x] = selectPieceUniversal;
    if (move == 'white'){
        //change piece on 'whiteBoard'
        white[x] = selectPiece;
        white[selectCoord] = '';
        //deletes captured piece
        if (black[x] != ''){
            if (black[x] == 'K'){
                gameOver('white');
            }
            black[x] = '';
        }

        //change move
        move = 'black';
    }
    else if (move == 'black'){
        //change piece on 'blackBoard'
        black[x] = selectPiece;
        black[selectCoord] = '';
        //deletes captured piece    
        if (white[x] != ''){
            if (white[x] == "K"){
                gameOver('black');
            }
            white[x] = '';
        }
        //change move
        move = 'white';


    }
    //reset clicks
    clickNum = 0;
}

function clearGray(){
    for (let i=1; i<9; i++){
        for (let x=1; x<9; x++)
        {
            var z = String.fromCharCode(96+i) + String(x);
            grayBoard[z] = '';
        }
    }
}

function selectFunc(a,b){
        //delares what coord has been chosen
        selectCoord = a;
        //declares what piece type has been chosen
        selectPiece = b;
        //declares what piece has been chosen
        if (move == 'white'){
            selectPieceUniversal = ('w' + b);
            }
        if (move == 'black'){
            selectPieceUniversal = ('b' + b);   
            }
}

function updateBoard(){
    //console.log(black);
    //console.log(white);
    console.log(move);
    for (let i=1; i<9; i++){
        for (let x=1; x<9; x++)
        {
            var z = String.fromCharCode(96+i) + String(x);
            document.getElementById(z).innerText = board[z];
            if (black[z] != ''){
                switch(black[z]){
                    case 'K':
                        document.getElementById(z).src = "assets/bK.png";
                        break;
                    case 'R':
                        document.getElementById(z).src = "assets/bR.png";
                        break;
                    case "B":
                        document.getElementById(z).src = "assets/bB.png";
                        break;
                    case "N":
                        document.getElementById(z).src = "assets/bN.png";
                        break;
                    case "Q":
                        document.getElementById(z).src = "assets/bQ.png";
                        break;
                    case "P":
                        document.getElementById(z).src = "assets/bP.png";
                        break;
                }
                document.getElementById(z).style.backgroundColor = 'beige';
                document.getElementById(z).style.color = '#000000';
                //all black pieces become black squares
                //document.getElementById(z).style.backgroundColor = '#000000';
                //document.getElementById(z).style.color = '#FFFFFF';
                //console.log("black");
            }
            else if (white[z] != ''){
                //all white pieces become white squares
                switch(white[z]){
                    case 'K':
                        document.getElementById(z).src = "assets/wK.png";
                        break;
                    case 'R':
                        document.getElementById(z).src = "assets/wR.png";
                        break;
                    case "B":
                        document.getElementById(z).src = "assets/wB.png";
                        break;
                    case "N":
                        document.getElementById(z).src = "assets/wN.png";
                        break;
                    case "Q":
                        document.getElementById(z).src = "assets/wQ.png";
                        break;
                    case "P":
                        document.getElementById(z).src = "assets/wP.png";
                        break;
                }
                document.getElementById(z).style.backgroundColor = 'beige';
                document.getElementById(z).style.color = '#000000';
                //document.getElementById(z).style.backgroundColor = '#FFFFFF';
                //document.getElementById(z).style.color = '#000000';
                //console.log("white");
            }
            if (grayBoard[z] != ""){
                //all gray pieces become gray squares
                document.getElementById(z).style.backgroundColor = "gray";
                
                //console.log("gray");
            }
            if ((grayBoard[z] == '') && (white[z] == '') && (black[z] == '')){
                //all empty squares are reset
                document.getElementById(z).src = "assets/blank.png";
                document.getElementById(z).style.backgroundColor = 'beige';
                document.getElementById(z).style.color = '#000000';

            }  
        }
    }
}

function changeMove(){
    clearGray();
    if (clickNum == 0){

        switchBoard = board;
        let switchWhite = white;
        let switchBlack = black;
        board = {};
        white = {};
        black = {};
        for (let i=8; i>0; i--){
            for (let x=8; x>0; x--){
                var z = (String.fromCharCode(96+i) + String(x));
                //alert(board[z] + ' became ' + switchBoard[invert[z]]);
                let y = invert[z];
                board[z] = switchBoard[y];
                white[z] = switchWhite[y];
                black[z] = switchBlack[y];
            }
        }
        updateBoard();  
        clickNum = 0;
}
else{
    console.log("clickNum is not 0");
}
}
//#region PIECES

function king(x, z){
    console.log('king');
    if (clickNum == 0){
        clearGray();

        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        selectFunc(x, 'K');
        clickNum = 1;
        //If not at the end of the baord
        if (String.fromCharCode(num - 1) != '`'){
            //coord in front of king
            let kingUp = (String.fromCharCode(num - 1) + String(x[1]));
            //if space is empty or occupied with enemy, gray square
            if (move == 'white' && white[kingUp] == ''){
                grayBoard[kingUp] = 'G';
            }
            else if (move == 'black' && black[kingUp] == ''){
                grayBoard[kingUp] = 'G';
            }
            //Coord Up to the right
            if(Number(x[1]) + Number(1) != 0){
                let kingUpRight = (String.fromCharCode(num - 1) + String(Number(x[1]) + Number(1)));
                if (move == 'white' && white[kingUpRight] == ''){
                    grayBoard[kingUpRight] = 'G';
                }
                else if (move == 'black' && black[kingUpRight] == ''){
                    grayBoard[kingUpRight] = 'G';
                }
            }
            //Coord up to the left
            if(Number(x[1]) - Number(1) != 0){
                let kingUpLeft = (String.fromCharCode(num - 1) + String(Number(x[1]) - Number(1)));
                if (move == 'white' && white[kingUpLeft] == ''){
                    grayBoard[kingUpLeft] = 'G';
                }
                else if (move == 'black' && black[kingUpLeft] == ''){
                    grayBoard[kingUpLeft] = 'G';
                }
            }
        }
        //If not at the end of the board
        if (String.fromCharCode(num + 1) != 'i'){
            //coord behind king
            let kingDown = (String.fromCharCode(num + 1) + String(x[1]));
            //if space is empty or occupied with enemy, gray square
            if (move == 'white' && white[kingDown] == ''){
                grayBoard[kingDown] = 'G';
            }
            else if (move == 'black' && black[kingDown] == ''){
                grayBoard[kingDown] = 'G';
            }
                        //Coord Up to the right
            if(Number(x[1]) + Number(1) != 0){
                let kingDownRight = (String.fromCharCode(num + 1) + String(Number(x[1]) + Number(1)));
                if (move == 'white' && white[kingDownRight] == ''){
                    grayBoard[kingDownRight] = 'G';
                }
                else if (move == 'black' && black[kingDownRight] == ''){
                    grayBoard[kingDownRight] = 'G';
                }
            }
            //Coord up to the left
            if(Number(x[1]) - Number(1) != 0){
                let kingDownLeft = (String.fromCharCode(num + 1) + String(Number(x[1]) - Number(1)));
                if (move == 'white' && white[kingDownLeft] == ''){
                    grayBoard[kingDownLeft] = 'G';
                }
                else if (move == 'black' && black[kingDownLeft] == ''){
                    grayBoard[kingDownLeft] = 'G';
                }
            }
        }
        //If not at the end of the baord
        if ((Number(x[1]) + Number(1)) != 0){
            //coord Right of king
            let kingRight = (String.fromCharCode(num) + String(Number(x[1]) + Number(1)));
            //if space is empty or occupied with enemy, gray square
            if (move == 'white' && white[kingRight] == ''){
                grayBoard[kingRight] = 'G';
            }
            else if (move == 'black' && black[kingRight] == ''){
                grayBoard[kingRight] = 'G';
            }
        }
        //If not at the end of the board
        if ((Number(x[1]) - Number(1)) != 9){
            //coord Left of king
            let kingLeft = (String.fromCharCode(num) + String(Number(x[1]) - Number(1)));
            //if space is empty or occupied with enemy, gray square
            if (move == 'white' && white[kingLeft] == ''){
                grayBoard[kingLeft] = 'G';
            }
            else if (move == 'black' && black[kingLeft] == ''){
                grayBoard[kingLeft] = 'G';
            }
        }
        updateBoard();

    }
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
}

function pawn(x,z){
    console.log('brr');
    //if the pawn is being selected
    if (clickNum == 0){
        clearGray();
        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        //returns coordinate in front of pawn
        let inFront = (String.fromCharCode(num - 1) + String(x[1]));
            if (board[inFront] == ''){
                selectFunc(x,'P');
                clickNum = 1;
                grayBoard[inFront] = 'G';
                gray.push(inFront);
            //if its the first move for the pawn,
            //allow two spaces forward to be moved
            if (x[0] == 'g'){
                let twoInFront = (String.fromCharCode(num - 2) + String(x[1]));
                if (board[twoInFront] == ''){
                    grayBoard[twoInFront] = 'G';
                    
                    //console.log('twoInFront: ' + twoInFront);
                }
            }
        }
            //if piece is d2, capture left is c1
            let captureRight = (String.fromCharCode(num - 1) + String(Number(x[1]) + Number(1)));
            //if piece is d2, capture right is c3
            let captureLeft = (String.fromCharCode(num - 1) + String(Number(x[1]) - Number(1)));
            if (move == 'white'){
                if (black[captureRight] != 0){
                    grayBoard[captureRight] = 'G';
                    selectFunc(x, 'P');
                    clickNum = 1;
                }
                if (black[captureLeft] != 0){
                    grayBoard[captureLeft] = "G";
                    selectFunc(x, 'P');
                    clickNum = 1;
                }
            }
            else if (move == 'black'){
                if (white[captureRight] != 0){
                    grayBoard[captureRight] = 'G';
                    selectFunc(x, 'P');
                    clickNum = 1;
                }
                if (white[captureLeft] != 0){
                    grayBoard[captureLeft] = "G";
                    selectFunc(x, 'P');
                    clickNum = 1;
                }
            }

        //updates board with new information
        updateBoard();
    }
    //Second Move
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
}

function knight(x){
    if (clickNum == 0){
        clearGray();
    
        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        selectFunc(x, 'N')
        clickNum = 1;
        
        //#region CHECK FOR MOVES

        //up2 right1
        let knight1 = (String.fromCharCode(num - 2) + String(Number(x[1]) + Number(1)));
        //up2 left1
        let knight2 = (String.fromCharCode(num - 2) + String(Number(x[1]) - Number(1)));
        //up1 right2
        let knight3 = (String.fromCharCode(num - 1) + String(Number(x[1]) + Number(2)));
        //up1 left2
        let knight4 = (String.fromCharCode(num - 1) + String(Number(x[1]) - Number(2)));
        //down1 right2
        let knight5 = (String.fromCharCode(num + 1) + String(Number(x[1]) + Number(2)));
        //down1 left2
        let knight6 = (String.fromCharCode(num + 1) + String(Number(x[1]) - Number(2)));
        //down2 right1
        let knight7 = (String.fromCharCode(num + 2) + String(Number(x[1]) + Number(1)));
        //down2 left1
        let knight8 = (String.fromCharCode(num + 2) + String(Number(x[1]) - Number(1)));
        //dictionary of possible coords
        let knights = [knight1, knight2, knight3, knight4, knight5, knight6, knight7, knight8];

        switch (move){
            case 'white':
                for (let i = 0; i < 8; i++)
                {
                    if (white[knights[i]] == ''){
                        grayBoard[knights[i]] = 'G';
                    }
                }
                break;
            case 'black':
                for (let i = 0; i < 8; i++)
                {
                    if (black[knights[i]] == ''){
                        grayBoard[knights[i]] = 'G';
                    }
                }
                break;
        }
        //#endregion

        updateBoard();
    }
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
        
}

function rookMovement(x){
//Right
        let q = 0;
        let rookRight = true;
        while (rookRight){
            q ++;
            let rookRightPos  = (String.fromCharCode(num) + String(Number(x[1]) + Number(q)));
            if (board[rookRightPos] == ""){
                grayBoard[rookRightPos] = 'G';
            }
            else{
                rookRight = false;
                switch (move){
                    case 'white':
                        if (black[rookRightPos] != ""){ 
                            grayBoard[rookRightPos] = "G";
                        }
                        break;
                    case 'black':
                        if(white[rookRightPos] != ""){
                            grayBoard[rookRightPos] = "G";
                        }
                }
            }
            
            if (q == 7){
                rookRight = false;
            }
        }

        //Left
        let p = 0;
        let rookLeft = true;
        while (rookLeft){
            p ++;
            let rookLeftPos  = (String.fromCharCode(num) + String(Number(x[1]) - Number(p)));
            if (board[rookLeftPos] == ""){
                grayBoard[rookLeftPos] = 'G';
            }
            else{
                rookLeft = false;
                switch (move){
                    case 'white':
                        if (black[rookLeftPos] != ""){ 
                            grayBoard[rookLeftPos] = "G";
                        }
                        break;
                    case 'black':
                        if(white[rookLeftPos] != ""){
                            grayBoard[rookLeftPos] = "G";
                        }
                }
            }
            
            if (p == 7){
                rookLeft = false;
            }
        }
        //Down
        let m = 0;
        let rookDown = true;
        while (rookDown){
            m ++;
            let rookDownPos = (String.fromCharCode(num + m) + String(x[1]));
            if (board[rookDownPos] == ""){
                grayBoard[rookDownPos] = 'G';
            }
            else{
                rookDown = false;
                switch (move){
                    case 'white':
                        if (black[rookDownPos] != ""){ 
                            grayBoard[rookDownPos] = "G";
                        }
                        break;
                    case 'black':
                        if(white[rookDownPos] != ""){
                            grayBoard[rookDownPos] = "G";
                        }
                }
            }
            
            if (m == 7){
                rookDown = false;
            }
        }
        //Up
        let i = 0;
        let rookUp = true;
        while (rookUp){
            i ++;
            let rookUpPos = (String.fromCharCode(num - i) + String(x[1]));

            //Up
            if (board[rookUpPos] == ""){
                grayBoard[rookUpPos] = 'G';
            }
            else{
                rookUp = false
                switch (move){
                    case 'white':
                        if (black[rookUpPos] != ""){ 
                            grayBoard[rookUpPos] = "G";
                        }
                        break;
                    case 'black':
                        if(white[rookUpPos] != ""){
                            grayBoard[rookUpPos] = "G";
                        }
                }
            }
            
            if (i == 7){
                rookUp = false;
            }
        }
}

function rook(x){
    if (clickNum == 0){
        clearGray();
        selectFunc(x,'R');
        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        clickNum = 1;
        rookMovement(x);
        updateBoard();
    }
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
}


function bishopMovement(x, num){
    //Up to the right
    let q = 0;
    let upRight = true;
    while (upRight){
        q ++;
        let upRightPos  = (String.fromCharCode(num - q) + String(Number(x[1]) + Number(q)));
        if (board[upRightPos] == ""){
            grayBoard[upRightPos] = 'G';
        }
        else{
            upRight = false;
            switch (move){
                case 'white':
                    if (black[upRightPos] != ""){ 
                        grayBoard[upRightPos] = "G";
                    }
                    break;
                case 'black':
                    if(white[upRightPos] != ""){
                        grayBoard[upRightPos] = "G";
                    }
            }
        }
        
        if (q == 7){
            upRight = false;
        }
    }

    //Down to the right
    let p = 0;
    let downRight = true;
    while (downRight){
        p ++;
        let downRightPos  = (String.fromCharCode(num + p) + String(Number(x[1]) + Number(p)));
        if (board[downRightPos] == ""){
            grayBoard[downRightPos] = 'G';
        }
        else{
            downRight = false;
            switch (move){
                case 'white':
                    if (black[downRightPos] != ""){ 
                        grayBoard[downRightPos] = "G";
                    }
                    break;
                case 'black':
                    if(white[downRightPos] != ""){
                        grayBoard[downRightPos] = "G";
                    }
            }
        }
        
        if (p == 7){
            downRight = false;
        }
    }
    //Up to the left
    let n = 0;
    let upLeft = true;
    while (upLeft){
        n ++;
        let upLeftPos  = (String.fromCharCode(num - n) + String(Number(x[1]) - Number(n)));
        if (board[upLeftPos] == ""){
            grayBoard[upLeftPos] = 'G';
        }
        else{
            upLeft = false;
            switch (move){
                case 'white':
                    if (black[upLeftPos] != ""){ 
                        grayBoard[upLeftPos] = "G";
                    }
                    break;
                case 'black':
                    if(white[upLeftPos] != ""){
                        grayBoard[upLeftPos] = "G";
                    }
            }
        }
        
        if (n == 7){
            downRight = false;
        }
}
    //Down to the left
    let m = 0;
    let downLeft = true;
    while (downLeft){
        m ++;
        let downLeftPos  = (String.fromCharCode(num + m) + String(Number(x[1]) - Number(m)));
        if (board[downLeftPos] == ""){
            grayBoard[downLeftPos] = 'G';
        }
        else{
            downLeft = false;
            switch (move){
                case 'white':
                    if (black[downLeftPos] != ""){ 
                        grayBoard[downLeftPos] = "G";
                    }
                    break;
                case 'black':
                    if(white[downLeftPos] != ""){
                        grayBoard[downLeftPos] = "G";
                    }
            }
        }
        
        if (m == 7){
            downRight = false;
        }
}
}

function bishop(x){
    if (clickNum == 0){
        selectFunc(x, 'B');
        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        clickNum = 1;

        bishopMovement(x, num);
        updateBoard();
    } 
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
}

function queen(x){
    if (clickNum == 0){
        selectFunc(x, 'Q');
        //Returns letter coordinate as an ascii numeral
        var ch = x[0];
        num = ch.charCodeAt();
        clickNum = 1;

        rookMovement(x);
        bishopMovement(x, num);
        updateBoard();
    }
    else if (clickNum == 1){
        clickTwo(x);
        changeMove();
    }
}
//#endregion
function identify(x,y){
    switch (y){
        case 'white':
            if (clickNum == 0){
                switch (white[x]){
                    //identify pawn
                    case 'P':
                        pawn(x, clickNum);
                        break;
                    //identify king
                    case 'K':
                        king(x, clickNum);
                        break;
                    //Identify Knight
                    case 'N':
                        knight(x);
                        break;
                    //Identify Rook
                    case "R":
                        rook(x);
                        break;
                    //Identify Bishop
                    case "B":
                        bishop(x);
                        break;
                    //Identify Queen
                    case "Q":
                        queen(x);
                        break;
                }
            }
            else if (clickNum == 1){
                switch (selectPiece){
                    //Identify Pawn
                    case 'P':
                        pawn(x, clickNum);
                        break;
                    //Identify King
                    case 'K':
                        king(x, clickNum);
                        break;
                    //Identify Knight
                    case 'N':
                        knight(x);
                        break;
                    //Identify Rook
                    case "R":
                        rook(x);
                        break;
                    //Identify Bishop
                    case "B":
                        bishop(x);
                        break;
                    //Identify Queen
                    case "Q":
                        queen(x);
                        break;
                }
            }
        break;

        case 'black':
            if (clickNum == 0){
                switch(black[x]){
                    //identify Pawn
                    case 'P':
                        pawn(x, clickNum);
                        break;
                    //Identify King
                    case "K":
                        king(x, clickNum);
                        break;
                    //Indetify Knight
                    case "N":
                        knight(x);
                        break;
                    //Identify Rook
                    case "R":
                        rook(x);
                        break;
                    //Identify Bishop
                    case "B":
                        bishop(x);
                        break;
                    //Identify Queen
                    case "Q":
                        queen(x);
                        break;
                }
            }
            else if (clickNum == 1){
                
                switch (selectPiece){
                    //Identify Pawn
                    case 'P':
                        pawn(x, clickNum);
                        break;
                    //Identify King
                    case 'K':
                        king(x, clickNum);
                        break;
                    //Identify Knight
                    case "N":
                        knight(x);
                        break;
                    //Identify Rook
                    case "R":
                        rook(x);
                        break;
                    //Identify Bishop
                    case "B":
                        bishop(x);
                        break;
                    //Identify Queen
                    case "Q":
                        queen(x);
                        break;
                }
            }
        break;
    }
}

function input(x){
    //if white's move, check if white piece is selected
    if (move == 'white'){
        if((grayBoard[x] == 'G') && (x != selectCoord)){
            identify(x, 'white');
            //console.log('198');
        }
        else if ((clickNum == 0) && (white[x] != '')){
            identify(x,'white');
            //console.log("202");
        }
        else if (clickNum == 1 && (white[x] != '')){
            clickNum = 0;
            clearGray();
            identify(x, 'white');
        }
    }
    //if black's move, check if black piece is selected
    else if (move == 'black'){
        if(grayBoard[x] == 'G' && (x != selectCoord)){
            identify(x, 'black');
        }
        else if ((clickNum == 0) && (black[x] != '')){
            identify(x,'black');
            //console.log("black move");
        }
        else if (clickNum == 1 && (black[x] != '')){
            clickNum = 0;
            clearGray();
            identify(x, 'black');
        }
    }
}

updateBoard();