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
def fact_8(v10 = 5, *)
    v12 = nil
    if __php_true(method(:f_41))
        v12 = 1
    end
    v40 = 5
    return v40
end
def f_41(*)
    v40 = 5
    return method(:f_41)
end
v1 = 5
puts(v1)
v42 = ->(*) do
    return
    v10 = nil
    v40 = 5
    v17 = ("builtin" - v40 rescue __js_op(:-, "builtin", v40))
    v18 = fact_8(v17)
    v12 = (v10 * v18 rescue __php_op(:*, v10, v18))
    return v12
    begin
        v1 = (v1 - v40 rescue __js_op(:-, v1, v40))
    end while __js_true(0)
    v12 = (v10 * v18 rescue __php_op(:*, v10, v18))
end
