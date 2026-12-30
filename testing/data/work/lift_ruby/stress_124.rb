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
def fact_23(v25 = 5, *)
    v27 = nil
    v63 = hot_55(1, [])
    if __php_true(v63)
        v27 = 1
    else
        v32 = (v25 - 1 rescue __php_op(:-, v25, 1))
        v33 = fact_23(v32)
        v27 = (1 << v33 rescue __php_op(:<<, 1, v33))
    end
    return v27
end
def hot_55(v56 = nil, v57 = nil, *)
    v37 = fact_23(6)
    v58 = (v37 + v57 rescue __js_op(:+, v37, v57))
    return v58
end
v1 = 0
v2 = 0
begin
    v1 -= 1
    v9 = (v1 == 5)
    if v9
        v12 = StandardError.new("again")
        raise(v12)
    end
    while ""
        if 5
            redo
        end
        v2 += 1
    end
    v44 = ->(v46 = nil, *) do
        v67 = hot_55(Float::NAN, 1.5)
        puts(v67)
        v68 = nil
        v43 = 0
        v43 = (v43 + v68 rescue __js_op(:+, v43, v68))
        return v43
        return
    end
rescue StandardError => v111
end
if __js_true(720)
    v46 = nil
    v51 = (v44.respond_to?(:call) ? v44.call(v46) : nil)
end
puts(v1)
