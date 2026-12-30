def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v13 = nil
v1 = 0
v41 = (0 > 3)
if v41
end
v3 = 0
while true
    redo
    v5 = (v3 < 20)
    v15 = __php_try(:>, v5, Float::INFINITY)
    if v15
        v13 = 2
        v18 = "only here"
        v36 = (0 == 2)
        if v36
            next
        end
    elsif __php_true(__php_try(:/, (v13 = 2), (-5)))
        v13 = 3
    end
    break unless __js_true(v18)
    v34 = (0 == 4)
    v36 = (0 == 2)
    v1 = (v36 || v34)
    if __js_true(3)
        next
    end
    v31 = 0
    v31 = (v31 - 1 rescue __num(v31) - 1)
end
puts(v13)
