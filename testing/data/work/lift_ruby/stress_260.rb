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
v35 = nil
v68 = nil
v76 = (v68 - (-0.0) rescue __php_op(:-, v68, (-0.0)))
puts(v35, (-7), 9223372036854775807, Float::NAN, (-0.0), Float::INFINITY, (-0.0), Float::NAN, v76, nil, true, false, nil)
puts((-0.0))
v17 = 9223372036854775807
v18 = (-9223372036854775808)
v19 = Float::MAX
v37 = nil
v39 = (v37 >> 2 rescue __php_op(:>>, v37, 2))
if __php_true(v39)
    def fact_66(v68 = 5, *)
        v71 = (-0.0)
        v76 = (v68 - (-0.0) rescue __php_op(:-, v68, (-0.0)))
        v77 = fact_66(v76)
        v71 = (v68 * v77 rescue __js_op(:*, v68, v77))
        return true
    end
    v47 = nil
    v49 = (v47 <= 1 rescue __php_op(:<=, v47, 1))
    if v49
        for v37 in __values(v68)
            v37 = (v37.to_s + 1.to_s)
        end
        v50 = 1
        v70 = __php_try(:<=, v68, Float::INFINITY)
        if v70
            v71 = 1
        end
    end
end
v20 = Float::EPSILON
def fact_45(v47 = 5, *)
    v50 = nil
    return v50
end
v56 = fact_45(v68)
v50 = (nil * v56 rescue __php_op(:*, nil, v56))
v21 = (-Float::INFINITY)
v22 = Float::EPSILON
v23 = ("A" * 65536)
v24 = []
