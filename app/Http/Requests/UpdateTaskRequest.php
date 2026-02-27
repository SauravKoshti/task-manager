<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTaskRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $task = $this->route('task');
        
        return [
            'title' => 'sometimes|required|string|min:3',
            'description' => 'nullable|string',
            'status' => [
                'sometimes',
                Rule::in(['todo', 'in_progress', 'done']),
                function ($attribute, $value, $fail) use ($task) {
                    if ($task && $task->status === 'done') {
                        $fail('Cannot change status from done.');
                    }
                    if ($task && $task->status === 'todo' && $value === 'done') {
                        $fail('Cannot transition from todo to done directly.');
                    }
                }
            ],
            'priority' => ['sometimes', Rule::in(['low', 'medium', 'high'])],
            'due_date' => [
                'nullable',
                'date',
                'after_or_equal:today',
                function ($attribute, $value, $fail) use ($task) {
                    $priority = $this->priority ?? ($task->priority ?? null);
                    if ($priority === 'high' && $value) {
                        $dueDate = \Carbon\Carbon::parse($value);
                        $maxDate = now()->addDays(7);
                        if ($dueDate->isAfter($maxDate)) {
                            $fail('High priority tasks must have a due date within the next 7 days.');
                        }
                    }
                }
            ]
        ];
    }

    public function messages()
    {
        return [
            'title.min' => 'The title must be at least 3 characters.',
            'due_date.after_or_equal' => 'The due date cannot be in the past.'
        ];
    }
}
