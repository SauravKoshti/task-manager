<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTaskRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'title' => 'required|string|min:3',
            'description' => 'nullable|string',
            'status' => ['nullable', Rule::in(['todo', 'in_progress', 'done'])],
            'priority' => ['nullable', Rule::in(['low', 'medium', 'high'])],
            'due_date' => [
                'nullable',
                'date',
                'after_or_equal:today',
                function ($attribute, $value, $fail) {
                    if ($this->priority === 'high' && $value) {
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
            'title.required' => 'The title field is required.',
            'title.min' => 'The title must be at least 3 characters.',
            'due_date.after_or_equal' => 'The due date cannot be in the past.'
        ];
    }
}
