import express from "express"
const app=express();
app.use(express.json());
let books=[
    {id:1,
    book:"geeta",
    author:"vedvayse"
    },
    {
        id:2,
        book:"ramayan",
        author:"valmiki"
    }
]
app.get("/",(req,res)=>{
    res.send("succesfully applied")
})
app.get("/book/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    const book=books.find(b=>b.id===id);
    if(!book){
        res.status(400).send("Not exist");
        return;
    }
    res.json(book);
})
app.post("/addbook", (req, res) => {
    const { id, book, author } = req.body;

    if (!id || !book || !author) {
        return res.status(400).json({
            message: "Title and Author required"
        });
    }

    const addnew = {
        id,
        book,
        author
    };

    books.push(addnew);

    res.status(201).json({
        message: "Successful add",
        book: addnew
    });

})
app.put("/change/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const bookp=books.find(b=>b.id===id);
    if(!bookp){
        res.status(400).json({
            message:"Not found"
        });
    }
    const {book,author}=req.body;
    if(book){
        bookp.book=book;
    }
    if(author){
        bookp.author=author;
    }
    res.json({
        message:"Book update"
    })
})
app.delete("/delete/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const book=books.findIndex(b=>b.id===id);
    if(book===-1){
        res.json({
            message:"Book not found"
        })
    }
    books.splice(book,1);
    res.json({
        message:"book deleted"
    })


})
app.listen(3300);