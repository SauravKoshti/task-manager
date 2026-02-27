<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Task extends Model
{
    use SoftDeletes;
    
    protected $fillable = [
        'title',
        'description',
        'status',
        'priority',
        'due_date'
    ];

    protected $attributes = [
        'status' => 'todo',
        'priority' => 'medium'
    ];

    protected $casts = [
        'due_date' => 'date'
    ];
}
