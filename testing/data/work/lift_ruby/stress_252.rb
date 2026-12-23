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
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v1 = 0
while true
    next
    if __js_true(Float::INFINITY)
        break
        break
        v32 = nil
        for v31 in __values(v32)
            v32 = nil
            v34 = nil
            v34 = __php_try(:+, Float::INFINITY, v34)
            puts(v31, v34)
            v41 = nil
            break
        end
    end
    v4 = (v32 < "b" rescue __js_op(:<, v32, "b"))
    break unless v4
    v41 = (v41 + 1 rescue __num(v41) + 1)
    redo
    v6 = 0
    for v34 in __values(v32)
        if __php_true(v34)
            nxt_2 = true
            break
        end
        v34 = __php_try(:+, Float::INFINITY, v34)
    end
    if nxt_2
        nxt_2 = false
        next
    end
    while __php_true([1, 2])
        v20 = v1
        v1 = (v1 + 1 rescue __num(v1) + 1)
        v28 = [v20]
        v28 = (v28 + 1 rescue __num(v28) + 1)
    end
    v20 = v1
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
v11 = (2 <= 2)
if v11
end
puts(2, v6)
return
