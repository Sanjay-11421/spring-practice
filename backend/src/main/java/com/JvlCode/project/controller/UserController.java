package com.JvlCode.project.controller;

import com.JvlCode.project.model.User;
import com.JvlCode.project.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@CrossOrigin
public class UserController {

    @Autowired
    UserService service;

    @GetMapping("/users")
    public List<User> getAll(){
        return service.getAll();
    }

    @GetMapping("/user/{id}")
    public Optional<User> getUserById(@PathVariable long id){
        return service.getUserById(id);
    }

    @PostMapping("/user")
    public User createOne(@RequestBody User user){
        return service.createOne(user);
    }

    @DeleteMapping("/user/{id}")
    public ResponseEntity<?> deleteOne(@PathVariable long id){
        boolean deleted = service.deleteOne(id);

        if (deleted) {
            return ResponseEntity.ok(Map.of("msg", "Delete successful"));
        } else {
            return ResponseEntity.status(404).body(Map.of("msg", "User not found"));
        }

    }
}
