package com.ejemplo.tareas;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service 
public class TareaService {

    private final TareaRepository tareaRepository;

    public TareaService(TareaRepository tareaRepository) {
        this.tareaRepository = tareaRepository;
    }

    public List<Tarea> listar(){
        return tareaRepository.findAll(Sort.by("id"));
    }

    public Tarea crear(String titulo){
        return tareaRepository.save(new Tarea(titulo.trim()));
    }

    public void borrar(Long id){
        tareaRepository.deleteById(id);
    }

}
