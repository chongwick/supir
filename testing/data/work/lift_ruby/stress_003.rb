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
v18 = nil
Object.define_method(:inner_9) do |*|
    return method(:inner_9)
    if __php_true(v18)
    end
end
def late_1(v7 = nil, *v8)
    v32 = nil
    for v34 in __values(v32)
        v12 = inner_9()
        v34 = (v7 + v12 rescue __php_op(:+, v7, v12))
    end
    v12 = inner_9()
    return v12
    v68 = 1
    v71 = (v68 = nil)
    for v31, v32 in __pairs(v71)
        break
        puts(v31, v34)
        v41 = nil
    end
end
v2 = nil
v4 = late_1("b")
puts(v4)
v2 = 10
v31 = nil
v12 = inner_9()
v7 = nil
v34 = (v7 + v12 rescue __php_op(:+, v7, v12))
puts(v31, v34)
v41 = nil
puts(v41)
v18 = nil
v16 = [1, []]
v20 = late_1(*v16)
puts(v20)
