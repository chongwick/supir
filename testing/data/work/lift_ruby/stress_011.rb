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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v26 = nil
v5 = [(-0.0), 2, 3, v26]
v6 = nil
begin
    v12 = 0
    v12 -= 1
    v46 = Float::EPSILON
    v20 = (v12 < v46)
    if v20
        raise(3)
    end
    if __php_true(3)
    end
rescue StandardError => v26
    retry
    while (0 < (v12 = 0))
        if v26
            v41 = (v46 + 3)
        end
        v20 = (v12 < v46)
        v20 += 1
    end
end
v7 = nil
v8 = nil
v48 = 1
v6, v48, *v48 = *v5
v51 = (v46 > 0 rescue __js_op(:>, v46, 0))
v51, v6 = *0
begin
    v46 = (v46 - v48)
end while (v20 = ((v12 = 0) < v46))
puts(v20, v7, v8)
