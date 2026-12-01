import { cleanup, render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ExpenseTracker from "./ExpenseTracker";
import userEvent from '@testing-library/user-event'


describe('Expense tracker app testing' ,()=>{
        test('this is my first test', ()=>{
    let x = 10;
    let y = 5;

    let ans = x+y;

    expect(ans).toBe(15);
    // check component render or not
        })

        test('check component render' , ()=>{
        render(<ExpenseTracker/>)
        cleanup()
        })


    test('check main heading display correctly',()=>{
            render(<ExpenseTracker/>)
            // let heading = screen.getByText('Expense Tracker App');
            // expect(heading).toBeInTheDocument()
            let heading = screen.getByRole('heading',{name:"Expense Tracker App"})
            expect(heading).toBeInTheDocument();
            cleanup()
    })

    test('check initial expenses',()=>{
            render(<ExpenseTracker/>);
            let allRows = screen.getAllByRole('row'); // []
            expect(allRows.length).toBe(5)
            cleanup()
    })

    test('delete selected expense from app ', async()=>{

        let user = userEvent.setup();

         render(<ExpenseTracker/>);
         let row = screen.getByRole('row',{name:/dinner/i});
         let button = within(row).getByRole('button',{name:"delete"});
        await user.click(button);
        expect(screen.queryByText('dinner')).not.toBeInTheDocument();
         let allRows = screen.getAllByRole('row'); // []
            expect(allRows.length).toBe(4)
            cleanup()
    })


//     Write test case to check total initial expense should be 2750




    








    
})

