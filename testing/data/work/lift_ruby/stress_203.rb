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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v1 = 1
v3 = (v1 > 0 rescue __php_op(:>, v1, 0))
v1 = 4
v9 = (v1 < (-5) rescue __js_op(:<, v1, (-5)))
if v3
    return
    while true
        v17 = [1, Float::EPSILON]
        v34 = 0
        v6 = "only here"
        puts(v34, v6)
        v13 = nil
        v20 = [v13]
        v21 = { "a" => v17, v1 => v20 }
        for v23, v24 in __pairs(v21)
            v26 = nil
            v28 = (v26 == 2)
            v26 = (v26 + v28 rescue __php_op(:+, v26, v28))
            puts(v23, v26)
        end
        v38 = (0 < 10)
        break unless v38
        v34 = (v34 + 1 rescue __js_op(:+, v34, 1))
        v40 = v34
        v35 = 0
        v35 = (v35 + 1 rescue __num(v35) + 1)
    end
    v1 = 2
    v6 = "only here"
    for v26 in __values(v24)
        v28 = (v26 == 2)
        v26 = (v26 + v28 rescue __php_op(:+, v26, v28))
        if v28
            next
        end
    end
elsif v9
    v1 = 3
end
puts(v34, v6)
v13 = nil
