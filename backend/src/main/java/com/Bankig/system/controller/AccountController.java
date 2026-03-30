package com.Bankig.system.controller;



import com.Bankig.system.model.Account;
import com.Bankig.system.service.AccountService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService service;

    public AccountController(AccountService service) {
        this.service = service;
    }

    @PostMapping
    public Account create(@RequestBody Account account) {
        return service.create(account);
    }

    @GetMapping
    public List<Account> getAll() {
        return service.getAll();
    }

    @PutMapping("/deposit/{id}")
    public Account deposit(@PathVariable Long id,
                           @RequestParam double amount) {
        return service.deposit(id, amount);
    }

    @PutMapping("/withdraw/{id}")
    public Account withdraw(@PathVariable Long id,
                            @RequestParam double amount) {
        return service.withdraw(id, amount);
    }
    @PutMapping("/transfer")
    public String transfer(@RequestParam Long fromId,
                           @RequestParam Long toId,
                           @RequestParam double amount) {

        service.transfer(fromId, toId, amount);
        return "Transfer Successful";
    }
}