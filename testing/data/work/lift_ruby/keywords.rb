def area(v2, if:)
    v3 = binding.local_variable_get(:if)
    v4 = (v2 - v3)
    return v4
end
v8 = area(10, if: 3)
puts(v8)
