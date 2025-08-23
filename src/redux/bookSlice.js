import { createSlice } from "@reduxjs/toolkit";
import first from '/src/assets/images/01.png';
import second from '/src/assets/images/02.png';
import third from '/src/assets/images/03.png';
import four from '/src/assets/images/04.png';

const bookSlice = createSlice({
    name: "books",
    initialState: {
        list: [{
            id: 1,
            title: "The Flash, Vol 1",
            description: "A Flash vol 1 description is a brief summary of a book's plot,characters, and themes.It helps readers get a sense of whatthe book is about.Book descriptions are often found on theback cover of the book, or on retailer websites.",
            author: "joshua Williamson",
            url: first,
            chapters: [{
                chapterNo:1,
                title: "first chapter",
                endDate: "2025-08-27",
                status: "pending"
            }]
        },
        {
            id: 2,
            title: "Titans Vol 2",
            description: "A flash vol 2 description is a brief summary of a book's plot,characters, and themes.It helps readers get a sense of whatthe book is about.Book descriptions are often found on theback cover of the book, or on retailer websites.",
            author: "Andrew Robinson",
            url: second
        },
        {
            id: 3,
            title: "Harly Quinn, Vol 1",
            description: "A Harly Quinn description is a brief summary of a book's plot,characters, and themes.It helps readers get a sense of whatthe book is about.Book descriptions are often found on theback cover of the book, or on retailer websites.",
            author: "Jimmy Palmiotti",
            url: third
        },
        {
            id: 4,
            title: "Suicide Squad #8",
            description: "A suicide description is a brief summary of a book's plot,characters, and themes.It helps readers get a sense of whatthe book is about.Book descriptions are often found on theback cover of the book, or on retailer websites.",
            author: "Tom Taylor",
            url: four
        }],
    },
    reducers: {
        addBook: (state, action) => {
            state.list.push(action.payload); // Add new book to the list
        },
        addChapter: (state, action) => {
            const { bookId, chapter } = action.payload;
            const book = state.list.find(book => bookId == book.id)
            if (book) {
                if (!book.chapters) {
                    book.chapters = [];
                    book.chapters.push(chapter)
                } else {
                    const cc = book.chapters.find(c => c.chapterNo == chapter.chapterNo)
                    if(cc)
                    {
                        cc.chapterNo = chapter.chapterNo;
                        cc.title = chapter.title;
                        cc.endDate = chapter.endDate;
                    }else{

                        book.chapters.push(chapter)
                    }
                }
            }
        },
        deleteChapter:(state,action) =>{
            const {bookId, chapterNo} = action.payload;
            const book = state.list.find(book => book.id == bookId);
            if(book)
            {
                book.chapters = book.chapters.filter(
                    (chapter)=>chapter.chapterNo != chapterNo
                )
            }
        },
        updateChapterStatus: (state, action) => {
            const { bookId, chapterNo } = action.payload;
            const book = state.list.find(book => bookId == book.id)
            if (book) {
                const chapter = book.chapters.find(item => item.chapterNo == chapterNo)
                chapter.status = "completed"
            }
        }
    },
});

export const { addBook, addChapter, updateChapterStatus,deleteChapter } = bookSlice.actions;
export default bookSlice.reducer;
