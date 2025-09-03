package com.JvlCode.project.service;

import com.JvlCode.project.model.User;
import com.JvlCode.project.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    UserRepo repo;

    public List<User> getAll() {
      return  repo.findAll();
    }

    public User createOne(User user) {
        return repo.save(user);
    }

    public boolean deleteOne(long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<User> getUserById(long id) {
        return repo.findById(id);
    }
}
